---
layout: single
title: "Personal Life"
permalink: /personal-life/
author_profile: true
---

<p class="viz-lead">A little window into life outside the office — travel, little adventures, and everyday moments.</p>

<h2>✈️ Travel Map</h2>

<p>Places I have visited so far: <strong>Munich &amp; Paris (2019)</strong>, and <strong>Chiang Mai, Kyoto &amp; Osaka (2025)</strong>.</p>

<link rel="stylesheet" href="{{ '/assets/vendor/leaflet/leaflet.css' | relative_url }}">
<div id="travel-map" class="viz-map" data-geojson="{{ '/assets/data/countries.geojson' | relative_url }}" role="region" aria-label="World map showing places visited"></div>

<div class="viz-legend">
  <span><i class="viz-dot" style="background:#2a9d8f;"></i>2019 · Europe</span>
  <span><i class="viz-dot" style="background:#e9c46a;"></i>2025 · Asia</span>
</div>

<p class="viz-meta">Hover or click a pin for the city and year. Map data: Natural Earth.</p>

<div class="viz-grid">
  <div class="viz-card viz-card--teal">
    <span class="viz-badge">2019</span>
    <h3>Munich &amp; Paris</h3>
    <p class="viz-meta">Germany · France</p>
  </div>
  <div class="viz-card viz-card--sand">
    <span class="viz-badge viz-badge--sand">Jan 2025</span>
    <h3>Chiang Mai</h3>
    <p class="viz-meta">Thailand</p>
  </div>
  <div class="viz-card viz-card--coral">
    <span class="viz-badge viz-badge--coral">Mar 2025</span>
    <h3>Kyoto &amp; Osaka</h3>
    <p class="viz-meta">Japan</p>
  </div>
</div>

<h2>Travel Snapshot</h2>

<div class="viz-story">
  <div class="viz-story-media">
    <img src="{{ '/images/travel-snapshot.jpg' | relative_url }}" alt="Travel snapshot">
  </div>
  <div class="viz-story-body">
    <span class="viz-badge viz-badge--sand">On the road</span>
    <h3>A favorite travel moment</h3>
    <p>I enjoy traveling, meeting new places, and collecting little stories along the way.</p>
    <p class="viz-meta">More travel photos and stories will be added here.</p>
  </div>
</div>

<script src="{{ '/assets/vendor/leaflet/leaflet.js' | relative_url }}"></script>
<script src="{{ '/assets/js/travel-map.js' | relative_url }}"></script>
