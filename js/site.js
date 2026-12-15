"use strict";

(function () {
  // 1. Mobile Navigation Drawer
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    const closeNav = () => {
      navToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("is-open", !expanded);
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  // 2. Table of Contents Toggle
  const tocToggle = document.querySelector(".toc-toggle");
  const tocList = document.querySelector(".toc-list");

  if (tocToggle && tocList) {
    tocToggle.addEventListener("click", () => {
      const collapsed = tocList.classList.toggle("is-collapsed");
      tocToggle.textContent = collapsed ? "開く" : "閉じる";
      tocToggle.setAttribute("aria-expanded", String(!collapsed));
    });
  }

  // 3. Lightweight Photo Lightbox
  const zoomableImages = document.querySelectorAll(
    ".photo-card img, .goshuin-card img, .article-hero-figure img"
  );

  if (zoomableImages.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "写真の拡大表示");

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "lightbox-close";
    closeBtn.setAttribute("aria-label", "閉じる");
    closeBtn.textContent = "×";

    const inner = document.createElement("div");
    inner.className = "lightbox-inner";

    const modalImg = document.createElement("img");
    modalImg.alt = "";

    const modalCaption = document.createElement("div");
    modalCaption.className = "lightbox-caption";

    inner.appendChild(modalImg);
    inner.appendChild(modalCaption);
    lightbox.appendChild(closeBtn);
    lightbox.appendChild(inner);
    document.body.appendChild(lightbox);

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      modalImg.src = "";
    };

    zoomableImages.forEach((img) => {
      img.addEventListener("click", () => {
        modalImg.src = img.currentSrc || img.src;
        modalImg.alt = img.alt || "";
        const figure = img.closest("figure");
        const figcaption = figure ? figure.querySelector("figcaption") : null;
        modalCaption.textContent = figcaption ? figcaption.textContent : img.alt || "";
        lightbox.classList.add("is-open");
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  // 4. Back to Top Button
  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "back-to-top";
  topBtn.setAttribute("aria-label", "ページ上部へ戻る");
  topBtn.textContent = "↑";
  document.body.appendChild(topBtn);

  const onScroll = () => {
    topBtn.classList.toggle("is-visible", window.scrollY > 360);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
