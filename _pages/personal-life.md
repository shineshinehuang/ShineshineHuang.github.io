---
layout: single
title: "Personal Life"
permalink: /personal-life/
author_profile: true
---

<p class="viz-lead">A little window into life outside the office — travel, little adventures, and everyday moments.</p>

<h2>Travel Map</h2>

<p>Places I have visited so far — including <strong>Munich, Paris, Chiang Mai, Kyoto, and Osaka</strong>, plus many cities across China.</p>

<link rel="stylesheet" href="{{ '/assets/vendor/leaflet/leaflet.css' | relative_url }}">
<div id="travel-map" class="viz-map" data-geojson="{{ '/assets/data/countries.geojson' | relative_url }}" role="region" aria-label="World map showing places visited"></div>

<div class="viz-legend">
  <span><i class="viz-dot" style="background:#2a9d8f;"></i>Europe</span>
  <span><i class="viz-dot" style="background:#e9c46a;"></i>Thailand &amp; Japan</span>
  <span><i class="viz-dot" style="background:#e76f51;"></i>China</span>
</div>

<p class="viz-meta">Hover or click a pin for the city. Zoom in to explore the China cluster. Map data: Natural Earth.</p>

<div class="viz-tag-cloud">
  <span class="viz-tag">Munich</span>
  <span class="viz-tag">Paris</span>
  <span class="viz-tag">Chiang Mai</span>
  <span class="viz-tag">Kyoto</span>
  <span class="viz-tag">Osaka</span>
  <span class="viz-tag">Hangzhou</span>
  <span class="viz-tag">Hong Kong</span>
  <span class="viz-tag">Shenzhen</span>
  <span class="viz-tag">Shanghai</span>
  <span class="viz-tag">Beijing</span>
  <span class="viz-tag">Nanjing</span>
  <span class="viz-tag">Suzhou</span>
  <span class="viz-tag">Changzhou</span>
  <span class="viz-tag">Dali</span>
  <span class="viz-tag">Lijiang</span>
  <span class="viz-tag">Dalian</span>
  <span class="viz-tag">Qingdao</span>
  <span class="viz-tag">Nanchang</span>
  <span class="viz-tag">Chongqing</span>
</div>

<h2>Travel Journal</h2>

<div class="viz-journal">
  <figure class="viz-journal-card">
    <img src="{{ '/images/travel/munich-exchange.jpg' | relative_url }}" alt="As an exchange student in Munich, Germany">
    <figcaption><strong>Munich, Germany</strong>As an exchange student in Munich.</figcaption>
  </figure>
  <figure class="viz-journal-card">
    <img src="{{ '/images/travel/chiang-mai-classmates.jpg' | relative_url }}" alt="City walk with classmates from Chiang Mai University">
    <figcaption><strong>Chiang Mai, Thailand</strong>City walk with classmates from Chiang Mai University.</figcaption>
  </figure>
  <figure class="viz-journal-card">
    <img src="{{ '/images/travel/kyoto-night.jpg' | relative_url }}" alt="Kyoto at night">
    <figcaption><strong>Kyoto, Japan</strong>Kyoto by night.</figcaption>
  </figure>
  <figure class="viz-journal-card">
    <img src="{{ '/images/travel-snapshot.jpg' | relative_url }}" alt="Travel snapshot">
    <figcaption><strong>On the road</strong>A favorite travel moment.</figcaption>
  </figure>
</div>

<script src="{{ '/assets/vendor/leaflet/leaflet.js' | relative_url }}"></script>
<script src="{{ '/assets/js/travel-map.js' | relative_url }}"></script>
