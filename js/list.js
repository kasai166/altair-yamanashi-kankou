"use strict";

(function () {
  const listContainer = document.getElementById("archiveList");
  const typeFilter = document.getElementById("typeFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const areaFilter = document.getElementById("areaFilter");
  const sortOrder = document.getElementById("sortOrder");
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");
  const resetBtn = document.getElementById("resetFilters");

  if (!listContainer || !typeFilter || !categoryFilter || !areaFilter || !sortOrder) {
    return;
  }

  const cards = Array.from(listContainer.querySelectorAll("[data-post-card]"));

  function applyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const category = params.get("category");
    const area = params.get("area");

    if (type && Array.from(typeFilter.options).some((o) => o.value === type)) {
      typeFilter.value = type;
    }
    if (category && Array.from(categoryFilter.options).some((o) => o.value === category)) {
      categoryFilter.value = category;
    }
    if (area && Array.from(areaFilter.options).some((o) => o.value === area)) {
      areaFilter.value = area;
    }
  }

  function render() {
    const selectedType = typeFilter.value;
    const selectedCategory = categoryFilter.value;
    const selectedArea = areaFilter.value;
    const mode = sortOrder.value;

    const matched = [];
    const unmatched = [];

    cards.forEach((card) => {
      const cardType = card.dataset.type || "";
      const cardCategories = (card.dataset.categories || "").split(",").map((s) => s.trim());
      const cardAreas = (card.dataset.areas || "").split(",").map((s) => s.trim());

      const okType = selectedType === "all" || cardType === selectedType;
      const okCategory = selectedCategory === "all" || cardCategories.includes(selectedCategory);
      const okArea = selectedArea === "all" || cardAreas.includes(selectedArea);

      if (okType && okCategory && okArea) {
        matched.push(card);
      } else {
        unmatched.push(card);
      }
    });

    matched.sort((a, b) => {
      const aDate = new Date(a.dataset.visitDate || "2000-01-01").getTime();
      const bDate = new Date(b.dataset.visitDate || "2000-01-01").getTime();
      return mode === "old" ? aDate - bDate : bDate - aDate;
    });

    matched.forEach((card) => {
      card.hidden = false;
      listContainer.appendChild(card);
    });

    unmatched.forEach((card) => {
      card.hidden = true;
    });

    if (resultCount) {
      const sortLabel = mode === "old" ? "訪問が古い順" : "訪問が新しい順";
      const parts = [];
      if (selectedType !== "all") {
        parts.push(selectedType === "report" ? "参拝・季節レポート" : "個別神社ガイド");
      }
      if (selectedCategory !== "all") parts.push(selectedCategory);
      if (selectedArea !== "all") parts.push(selectedArea);

      if (parts.length === 0) {
        resultCount.textContent = `表示条件：すべて（${sortLabel}）`;
      } else {
        resultCount.textContent = `絞り込み中：${parts.join(" ／ ")}（${sortLabel}）`;
      }
    }
    if (emptyState) {
      emptyState.hidden = matched.length > 0;
    }
  }

  applyQueryParams();
  render();

  [typeFilter, categoryFilter, areaFilter, sortOrder].forEach((el) => {
    el.addEventListener("change", render);
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      typeFilter.value = "all";
      categoryFilter.value = "all";
      areaFilter.value = "all";
      sortOrder.value = "new";
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, "", window.location.pathname);
      }
      render();
    });
  }
})();
