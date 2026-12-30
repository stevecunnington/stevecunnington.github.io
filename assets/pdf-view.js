// Draws every page of the PDF named in data-src, with working links.
// Always reads the current file, so replacing the PDF is all that's needed to update it.
import * as pdfjs from './pdfjs/pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.mjs', import.meta.url).href;

const box = document.querySelector('.pdf');
try {
  const pdf = await pdfjs.getDocument({ url: box.dataset.src, isEvalSupported: false }).promise;
  box.textContent = '';
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const size = page.getViewport({ scale: 1 });
    // At least twice the displayed size, so text stays sharp on high-resolution screens
    const view = page.getViewport({ scale: box.clientWidth * Math.max(2, devicePixelRatio) / size.width });
    const sheet = document.createElement('div');
    sheet.className = 'pdf-page';
    const canvas = document.createElement('canvas');
    canvas.width = view.width;
    canvas.height = view.height;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', `CV page ${n} of ${pdf.numPages}. Download the PDF for a text version.`);
    sheet.append(canvas);
    box.append(sheet);
    await page.render({ canvasContext: canvas.getContext('2d'), viewport: view }).promise;
    for (const a of await page.getAnnotations()) {
      if (a.subtype !== 'Link' || !a.url) continue;
      const [x1, y1, x2, y2] = pdfjs.Util.normalizeRect(size.convertToViewportRectangle(a.rect));
      const link = document.createElement('a');
      link.href = a.url;
      if (!a.url.startsWith('mailto:')) { link.target = '_blank'; link.rel = 'noopener'; }
      link.setAttribute('aria-label', a.url);
      link.style.cssText = `left:${100 * x1 / size.width}%;top:${100 * y1 / size.height}%;width:${100 * (x2 - x1) / size.width}%;height:${100 * (y2 - y1) / size.height}%`;
      sheet.append(link);
    }
  }
} catch (e) {
  console.error(e);
  box.innerHTML = '<p>The CV could not be shown here. Please use the download link above.</p>';
}
