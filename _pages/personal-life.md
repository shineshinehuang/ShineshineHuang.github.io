---
layout: single
title: "Personal Life"
permalink: /personal-life/
author_profile: true
---

<p class="viz-lead">A little window into life outside the office — travel, little adventures, and everyday moments.</p>

<p class="viz-meta">Click any photo to enlarge.</p>

<div class="viz-pet">
  <img src="{{ '/images/pets/xicha.jpg' | relative_url }}" alt="Xicha, my cat">
  <div class="viz-pet-body">
    <span class="viz-badge viz-badge--rose">Cat</span>
    <p><strong>Xicha</strong> — my cat.</p>
  </div>
</div>

<h2>Travel Map</h2>

<p>Places I have visited so far — including <strong>Munich, Paris, Chiang Mai, Kyoto, and Osaka</strong>, plus many cities across China.</p>

<link rel="stylesheet" href="{{ '/assets/vendor/leaflet/leaflet.css' | relative_url }}">
<div id="travel-map" class="viz-map" data-geojson="{{ '/assets/data/countries.geojson' | relative_url }}" role="region" aria-label="World map showing places visited"></div>

<div class="viz-legend">
  <span><i class="viz-dot" style="background:#2a9d8f;"></i>Europe</span>
  <span><i class="viz-dot" style="background:#e9c46a;"></i>Thailand &amp; Japan</span>
  <span><i class="viz-dot" style="background:#e76f51;"></i>China</span>
</div>

<p class="viz-meta">Hover or click a pin, or choose a city below, to focus the map. Zoom in to explore the China cluster. Map data: Natural Earth.</p>

<div class="viz-tag-cloud">
  <button type="button" class="viz-tag viz-tag--button" data-city="Munich">Munich</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Paris">Paris</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Chiang Mai">Chiang Mai</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Kyoto">Kyoto</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Osaka">Osaka</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Hangzhou">Hangzhou</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Hong Kong">Hong Kong</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Shenzhen">Shenzhen</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Shanghai">Shanghai</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Beijing">Beijing</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Nanjing">Nanjing</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Suzhou">Suzhou</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Changzhou">Changzhou</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Dali">Dali</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Lijiang">Lijiang</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Dalian">Dalian</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Qingdao">Qingdao</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Nanchang">Nanchang</button>
  <button type="button" class="viz-tag viz-tag--button" data-city="Chongqing">Chongqing</button>
  <button type="button" class="viz-tag viz-tag--button" id="travel-map-reset">All places</button>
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
    <img src="{{ '/images/travel/chiang-mai-elephant.jpg' | relative_url }}" alt="With an elephant in Chiang Mai">
    <figcaption><strong>Chiang Mai, Thailand</strong>With an elephant in Chiang Mai.</figcaption>
  </figure>
  <figure class="viz-journal-card">
    <img src="{{ '/images/travel/kyoto-night.jpg' | relative_url }}" alt="Kyoto at night">
    <figcaption><strong>Kyoto, Japan</strong>Kyoto by night.</figcaption>
  </figure>
</div>

<script src="{{ '/assets/vendor/leaflet/leaflet.js' | relative_url }}"></script>
<script src="{{ '/assets/js/travel-map.js' | relative_url }}"></script>
