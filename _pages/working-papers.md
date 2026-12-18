---
layout: single
title: "Working Papers"
permalink: /working-papers/
author_profile: true
redirect_from:
  - /publications/
  - /publications.html
---

<p class="viz-lead">Working papers and ongoing research projects. Click through to read more on each paper's page.</p>

<div class="viz-grid">
{% for post in site.publications reversed %}
  <article class="viz-card viz-card--teal">
    <span class="viz-badge">{{ post.status | default: "Working paper" }}</span>
    <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
    <p class="viz-meta"><span class="viz-date">{{ post.date | date: "%Y" }}</span> · {{ post.authors }}</p>
    <p>{{ post.excerpt | strip_html }}</p>
    {% if post.question %}<p><strong>Question:</strong> {{ post.question }}</p>{% endif %}
    {% if post.data or post.methods %}
    <div class="viz-mini">
      {% if post.data %}<div class="viz-mini-item"><strong>Data / design</strong>{{ post.data }}</div>{% endif %}
      {% if post.methods %}<div class="viz-mini-item"><strong>Methods</strong>{{ post.methods }}</div>{% endif %}
    </div>
    {% endif %}
    <div class="viz-tag-cloud">
      {% for tag in post.tags %}<span class="viz-tag">{{ tag }}</span>{% endfor %}
    </div>
    <p><a class="viz-link" href="{{ post.url | relative_url }}">Read more →</a></p>
  </article>
{% endfor %}
</div>

<h2>Research Projects</h2>

<div class="viz-grid">
  <article class="viz-card viz-card--blue">
    <span class="viz-badge viz-badge--blue">Research project</span>
    <h3>GovSim Studio: An Evidence-Based Serious Game Platform</h3>
    <p class="viz-meta"><span class="viz-date">2026</span> · Research team member</p>
    <p>Contributed to framework design and testing for a serious game platform supporting evidence-based decision-making. The team was awarded full-project funding under Tsinghua University's 2026 Computational Social Science Research Award Program.</p>
    <div class="viz-tag-cloud">
      <span class="viz-tag">Serious game</span>
      <span class="viz-tag">Evidence-based decision-making</span>
      <span class="viz-tag">Computational social science</span>
    </div>
  </article>
  <article class="viz-card viz-card--sand">
    <span class="viz-badge viz-badge--sand">Field research</span>
    <h3>Yunnan Field Research</h3>
    <p class="viz-meta"><span class="viz-date">2023</span> · Zhejiang University–Yunnan University joint summer social practice team</p>
    <p>Conducted field research in Baoshan, Yunnan, exploring rural industrial development and local governance. The team was recognized as a National Outstanding Team in the 2023 “Three Rural” Social Practice Program.</p>
    <div class="viz-tag-cloud">
      <span class="viz-tag">Field research</span>
      <span class="viz-tag">Rural revitalization</span>
      <span class="viz-tag">Local governance</span>
    </div>
    <p><a class="viz-link" href="https://mp.weixin.qq.com/s?__biz=MjM5MTM3NDc2Mw==&mid=2650082239&idx=3&sn=559f5a75e712555322df9a699ce79331" target="_blank" rel="noopener">Read the field note →</a></p>
  </article>
</div>
