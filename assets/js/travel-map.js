(function () {
  var el = document.getElementById("travel-map");
  if (!el || typeof L === "undefined") return;

  var map = L.map(el, {
    zoomControl: true,
    scrollWheelZoom: false,
    attributionControl: true,
    minZoom: 1,
    maxZoom: 6,
    worldCopyJump: true
  }).setView([28, 95], 2);

  if (map.attributionControl) {
    map.attributionControl.addAttribution("Map data: Natural Earth");
  }

  function styleCountry(feature) {
    return {
      fillColor: "#dbeafe",
      fillOpacity: 0.95,
      color: "#ffffff",
      weight: 0.5
    };
  }

  fetch(el.dataset.geojson)
    .then(function (response) { return response.json(); })
    .then(function (world) {
      L.geoJSON(world, {
        style: styleCountry,
        interactive: false
      }).addTo(map);

      var teal = "#2a9d8f";
      var gold = "#e9c46a";
      var coral = "#e76f51";

      var places = [
        { name: "Munich", country: "Germany", year: "2019", lat: 48.1351, lng: 11.5820, color: teal },
        { name: "Paris", country: "France", year: "2019", lat: 48.8566, lng: 2.3522, color: teal },
        { name: "Chiang Mai", country: "Thailand", year: "2025", lat: 18.7883, lng: 98.9853, color: gold },
        { name: "Kyoto", country: "Japan", year: "2025", lat: 35.0116, lng: 135.7681, color: gold },
        { name: "Osaka", country: "Japan", year: "2025", lat: 34.6937, lng: 135.5023, color: gold },
        { name: "Hangzhou", country: "China", small: true, lat: 30.2741, lng: 120.1551, color: coral },
        { name: "Hong Kong", country: "China", small: true, lat: 22.3193, lng: 114.1694, color: coral },
        { name: "Shenzhen", country: "China", small: true, lat: 22.5431, lng: 114.0579, color: coral },
        { name: "Shanghai", country: "China", small: true, lat: 31.2304, lng: 121.4737, color: coral },
        { name: "Beijing", country: "China", small: true, lat: 39.9042, lng: 116.4074, color: coral },
        { name: "Nanjing", country: "China", small: true, lat: 32.0603, lng: 118.7969, color: coral },
        { name: "Suzhou", country: "China", small: true, lat: 31.2989, lng: 120.5853, color: coral },
        { name: "Changzhou", country: "China", small: true, lat: 31.8107, lng: 119.9737, color: coral },
        { name: "Dali", country: "China", small: true, lat: 25.6065, lng: 100.2676, color: coral },
        { name: "Lijiang", country: "China", small: true, lat: 26.8550, lng: 100.2278, color: coral },
        { name: "Dalian", country: "China", small: true, lat: 38.9140, lng: 121.6147, color: coral },
        { name: "Qingdao", country: "China", small: true, lat: 36.0671, lng: 120.3826, color: coral },
        { name: "Nanchang", country: "China", small: true, lat: 28.6820, lng: 115.8579, color: coral },
        { name: "Chongqing", country: "China", small: true, lat: 29.5630, lng: 106.5516, color: coral }
      ];

      var bounds = [];
      var markers = {};

      places.forEach(function (place) {
        var size = place.small ? 14 : 18;
        var dotClass = "viz-pin-dot" + (place.small ? " viz-pin-dot--calm" : "");
        var icon = L.divIcon({
          className: "viz-pin",
          html: '<span class="' + dotClass + '" style="--pin-color:' + place.color + '"></span>',
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
          popupAnchor: [0, -10]
        });

        var marker = L.marker([place.lat, place.lng], {
          icon: icon,
          riseOnHover: true
        }).addTo(map);

        marker.bindTooltip(place.name + (place.year ? " · " + place.year : ""), {
          direction: "top",
          offset: [0, -8],
          opacity: 0.9
        });

        marker.bindPopup(
          "<strong>" + place.name + "</strong><br>" +
          place.country + (place.year ? " · " + place.year : "")
        );
        bounds.push([place.lat, place.lng]);
        markers[place.name] = { marker: marker, place: place };
      });

      map.fitBounds(bounds, { padding: [45, 45], maxZoom: 4 });

      var cityButtons = Array.prototype.slice.call(document.querySelectorAll(".viz-tag--button[data-city]"));

      cityButtons.forEach(function (button) {
        button.addEventListener("click", function () {
          var item = markers[button.dataset.city];
          if (!item) return;

          cityButtons.forEach(function (other) {
            var isActive = other === button;
            other.classList.toggle("is-active", isActive);
            other.setAttribute("aria-pressed", isActive ? "true" : "false");
          });

          map.flyTo(item.marker.getLatLng(), item.place.small ? 5 : 4, { duration: 1.2 });
          item.marker.openPopup();

          var mapRect = map.getContainer().getBoundingClientRect();
          if (mapRect.top < 0 || mapRect.bottom > window.innerHeight) {
            map.getContainer().scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
      });

      var resetButton = document.getElementById("travel-map-reset");
      if (resetButton) {
        resetButton.addEventListener("click", function () {
          cityButtons.forEach(function (button) {
            button.classList.remove("is-active");
            button.setAttribute("aria-pressed", "false");
          });
          map.closePopup();
          map.fitBounds(bounds, { padding: [45, 45], maxZoom: 4 });
        });
      }
    })
    .catch(function (error) {
      console.error("Travel map failed:", error);
    });
})();
