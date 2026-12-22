(function () {
  const RA_INFO = {
    RA1: { titulo: "Caracteriza la Inteligencia Artificial fuerte y débil determinando usos y posibilidades.", unidad: "UD1 · Inteligencia Artificial débil, fuerte y fronteras con el Machine Learning", peso: "17 %", href: "resultados-aprendizaje/ra1/" },
    RA2: { titulo: "Determina técnicas y herramientas de sistemas de aprendizaje automático (Machine Learning), testeando su aplicabilidad para la resolución de problemas.", unidad: "UD2 · Paradigmas, técnicas y ecosistema de herramientas de Machine Learning", peso: "17 %", href: "resultados-aprendizaje/ra2/" },
    RA3: { titulo: "Aplica algoritmos de aprendizaje supervisado, optimizando el resultado del modelo y minimizando los riesgos asociados.", unidad: "UD3 · Aprendizaje supervisado: entrenamiento, optimización y mitigación de riesgos", peso: "17 %", href: "resultados-aprendizaje/ra3/" },
    RA4: { titulo: "Aplica técnicas de aprendizaje no supervisado relacionándolas con los tipos de problemas que tratan de resolver.", unidad: "UD4 · Aprendizaje no supervisado: clustering, reducción dimensional y anomalías", peso: "17 %", href: "resultados-aprendizaje/ra4/" },
    RA5: { titulo: "Aplica modelos computacionales de redes neuronales comparándolos con otros métodos de inteligencia artificial.", unidad: "UD5 · Redes neuronales y Deep Learning con PyTorch", peso: "16 %", href: "resultados-aprendizaje/ra5/" },
    RA6: { titulo: "Valora la calidad de los resultados obtenidos en la práctica con sistemas de aprendizaje automático integrando principios fundamentales de la computación.", unidad: "UD6 · Evaluación de calidad, principios de computación y extracción a gran escala", peso: "16 %", href: "resultados-aprendizaje/ra6/" },
  };
  function formatPct(value) { return value.toFixed(2).replace(".", ",") + " %"; }
  function initWidget(widget) {
    if (widget.dataset.ceBound === "1") return;
    widget.dataset.ceBound = "1";
    const pills = Array.from(widget.querySelectorAll(".ce-pill"));
    const searchInput = widget.querySelector(".ce-search-input");
    const rows = Array.from(widget.querySelectorAll("tbody tr[data-ra]"));
    const emptyRow = widget.querySelector(".ce-empty-row");
    const banner = widget.querySelector(".ce-ra-banner");
    const countEl = widget.querySelector("[data-ce-count]");
    const raSumEl = widget.querySelector("[data-ce-ra-sum]");
    const globalSumEl = widget.querySelector("[data-ce-global-sum]");
    const footRaEl = widget.querySelector("[data-ce-foot-ra]");
    const footGlobalEl = widget.querySelector("[data-ce-foot-global]");
    let activeRa = "ALL";
    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visible = 0, raSum = 0, globalSum = 0;
      rows.forEach((row) => {
        const matchRa = activeRa === "ALL" || row.dataset.ra === activeRa;
        const matchText = !query || row.textContent.toLowerCase().includes(query);
        const show = matchRa && matchText;
        row.hidden = !show;
        if (show) { visible += 1; raSum += parseFloat(row.dataset.pesoRa || "0"); globalSum += parseFloat(row.dataset.pesoGlobal || "0"); }
      });
      if (emptyRow) emptyRow.hidden = visible > 0;
      if (countEl) countEl.textContent = String(visible);
      const raText = activeRa !== "ALL" ? formatPct(raSum) : "—";
      const globalText = formatPct(globalSum);
      if (raSumEl) raSumEl.textContent = raText;
      if (globalSumEl) globalSumEl.textContent = globalText;
      if (footRaEl) footRaEl.textContent = raText;
      if (footGlobalEl) footGlobalEl.textContent = globalText;
      if (banner) {
        if (activeRa !== "ALL" && RA_INFO[activeRa]) {
          const info = RA_INFO[activeRa];
          banner.hidden = false;
          banner.innerHTML = `<strong>${activeRa} (${info.peso})</strong> — ${info.unidad}: ${info.titulo} <a href="${info.href}">Ver ficha y rúbrica &rarr;</a>`;
        } else { banner.hidden = true; banner.innerHTML = ""; }
      }
    }
    pills.forEach((pill) => pill.addEventListener("click", () => {
      activeRa = pill.dataset.ra || "ALL";
      pills.forEach((p) => { const active = p === pill; p.classList.toggle("is-active", active); p.setAttribute("aria-pressed", active ? "true" : "false"); });
      applyFilter();
    }));
    if (searchInput) searchInput.addEventListener("input", applyFilter);
    applyFilter();
  }
  function boot() { document.querySelectorAll("[data-ce-filter-widget]").forEach(initWidget); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
