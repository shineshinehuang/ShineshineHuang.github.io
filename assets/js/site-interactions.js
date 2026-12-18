(function () {
  var imageSelector = ".viz-art img, .viz-journal-card img, .viz-story-media img, .viz-feature img, .viz-pet img";
  var images = Array.prototype.slice.call(document.querySelectorAll(imageSelector));

  if (images.length) {
    var overlay = document.createElement("div");
    overlay.className = "viz-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Image preview");
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<button type="button" class="viz-lightbox-close" aria-label="Close image">×</button>' +
      '<img alt="">' +
      '<div class="viz-lightbox-caption"></div>';
    document.body.appendChild(overlay);

    var overlayImage = overlay.querySelector("img");
    var caption = overlay.querySelector(".viz-lightbox-caption");
    var closeButton = overlay.querySelector(".viz-lightbox-close");

    function openImage(image) {
      overlayImage.src = image.currentSrc || image.src;
      overlayImage.alt = image.alt || "";
      caption.textContent = image.alt || "";
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("viz-lightbox-open");
      closeButton.focus();
    }

    function closeImage() {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("viz-lightbox-open");
      overlayImage.removeAttribute("src");
    }

    images.forEach(function (image) {
      image.classList.add("viz-lightbox-trigger");
      image.setAttribute("tabindex", "0");
      image.setAttribute("role", "button");
      image.addEventListener("click", function () { openImage(image); });
      image.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openImage(image);
        }
      });
    });

    overlay.addEventListener("click", function (event) {
      if (event.target === overlay || event.target === closeButton) closeImage();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && overlay.classList.contains("is-open")) closeImage();
    });
  }

  document.querySelectorAll(".viz-gantt-row[data-target]").forEach(function (row) {
    if (!row.hasAttribute("tabindex")) row.setAttribute("tabindex", "0");
    if (!row.hasAttribute("role")) row.setAttribute("role", "button");

    function focusTarget() {
      var target = document.querySelector(row.dataset.target);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.add("is-highlighted");
      window.setTimeout(function () {
        target.classList.remove("is-highlighted");
      }, 2000);
    }

    row.addEventListener("click", focusTarget);
    row.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        focusTarget();
      }
    });
  });
})();
