"use strict";

(function () {
  const grid = document.getElementById("shrineGrid");
  const areaButtons = Array.from(document.querySelectorAll("[data-filter-area]"));
  const benefitButtons = Array.from(document.querySelectorAll("[data-filter-benefit]"));
  const resultCount = document.getElementById("shrineCount");
  const emptyState = document.getElementById("shrineEmpty");
  const resetBtn = document.getElementById("resetShrineFilters");

  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll("[data-shrine-card]"));
  let currentArea = "all";
  let currentBenefit = "all";

  function syncButtonStates() {
    areaButtons.forEach((btn) => {
      const active = btn.dataset.filterArea === currentArea;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    benefitButtons.forEach((btn) => {
      const active = btn.dataset.filterBenefit === currentBenefit;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function render() {
    let visibleCount = 0;

    cards.forEach((card) => {
      const area = card.dataset.area || "";
      const benefits = (card.dataset.benefits || "").split(",").map((s) => s.trim());

      const okArea = currentArea === "all" || area === currentArea;
      const okBenefit = currentBenefit === "all" || benefits.includes(currentBenefit);

      const show = okArea && okBenefit;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (resultCount) {
      if (currentArea === "all" && currentBenefit === "all") {
        resultCount.textContent = "表示条件：すべてのエリア・ご利益";
      } else {
        const parts = [];
        if (currentArea !== "all") parts.push(`エリア：${currentArea}`);
        if (currentBenefit !== "all") parts.push(`ご利益：${currentBenefit}`);
        resultCount.textContent = `絞り込み中（${parts.join(" ／ ")}）`;
      }
    }
    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
    syncButtonStates();
  }

  // Read initial query parameters (?area=...&benefit=...)
  const params = new URLSearchParams(window.location.search);
  const qArea = params.get("area");
  const qBenefit = params.get("benefit");
  if (qArea && areaButtons.some((b) => b.dataset.filterArea === qArea)) {
    currentArea = qArea;
  }
  if (qBenefit && benefitButtons.some((b) => b.dataset.filterBenefit === qBenefit)) {
    currentBenefit = qBenefit;
  }

  areaButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentArea = btn.dataset.filterArea || "all";
      render();
    });
  });

  benefitButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentBenefit = btn.dataset.filterBenefit || "all";
      render();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      currentArea = "all";
      currentBenefit = "all";
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, "", window.location.pathname);
      }
      render();
    });
  }

  render();
})();
