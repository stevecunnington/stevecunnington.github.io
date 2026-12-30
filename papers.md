---
title: Papers
permalink: /papers/
---
<!-- The list is built from _data/papers.yml: add new papers there. -->
<div class="logos">
<a href="https://arxiv.org/search/?searchtype=author&amp;query=Cunnington%2C+S"><img src="/images/logo-arxiv.jpg" alt="arXiv" width="52" height="52"></a>
<a href="https://ui.adsabs.harvard.edu/search/q=author%3A%22cunnington%2Cs%22&amp;sort=date%20desc"><img src="/images/logo-ads.png" alt="NASA ADS" width="105" height="52"></a>
</div>

**List of Papers/Publications:**

{% assign n = site.data.papers | size %}{% for p in site.data.papers %}<p><strong>{{ n }}. {{ p.title }}</strong><br><a href="https://arxiv.org/pdf/{{ p.arxiv }}">https://arxiv.org/pdf/{{ p.arxiv }}</a></p>
{% assign n = n | minus: 1 %}{% endfor %}
