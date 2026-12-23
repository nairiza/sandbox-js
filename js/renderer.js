window.AlgoSandbox = window.AlgoSandbox || {};

window.AlgoSandbox.Renderer = (function () {
  const stageEl = document.getElementById("stage");
  const statusEl = document.getElementById("statusText");
  const compEl = document.getElementById("statComparisons");
  const swapEl = document.getElementById("statSwaps");
  const stepEl = document.getElementById("statSteps");
  const timeEl = document.getElementById("statTime");
  const historyEl = document.getElementById("historyList");

  function renderBars(step) {
    const arr = step.array || [];
    const maxVal = Math.max(1, ...arr);
    const comparing = new Set(step.comparing || []);
    const swapping = new Set(step.swapping || []);
    const sorted = new Set(step.sorted || []);
    const discarded = new Set(step.discarded || []);
    const showLabels = arr.length <= 28;

    const fragment = document.createDocumentFragment();
    arr.forEach((val, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "bar-wrap";

      const bar = document.createElement("div");
      bar.className = "bar";
      bar.style.height = `${Math.max(4, (val / maxVal) * 100)}%`;
      bar.title = `Índice ${idx}: ${val}`;

      if (step.found === idx) bar.classList.add("is-found");
      else if (swapping.has(idx)) bar.classList.add("is-swapping");
      else if (comparing.has(idx)) bar.classList.add("is-comparing");
      else if (step.pivot === idx) bar.classList.add("is-pivot");
      else if (sorted.has(idx)) bar.classList.add("is-sorted");

      if (discarded.has(idx)) bar.classList.add("is-discarded");

      wrap.appendChild(bar);

      if (showLabels) {
        const lbl = document.createElement("span");
        lbl.className = "bar-label";
        lbl.textContent = String(val);
        wrap.appendChild(lbl);
      }

      fragment.appendChild(wrap);
    });

    stageEl.innerHTML = "";
    stageEl.appendChild(fragment);

    if (step.message) {
      statusEl.textContent = step.message;
    }
  }

  function renderStats(state) {
    compEl.textContent = String(state.comparisons);
    swapEl.textContent = String(state.swaps);
    stepEl.textContent = String(state.steps);
    timeEl.textContent = String(Math.round(state.elapsedMs));
  }

  function renderMeta(algoKey) {
    const meta = window.AlgoSandbox.CONFIG.ALGORITHMS[algoKey];
    if (!meta) return;
    document.getElementById("metaName").textContent = meta.name;
    document.getElementById("metaDesc").textContent = meta.desc;
    document.getElementById("metaBest").textContent = meta.best;
    document.getElementById("metaAvg").textContent = meta.avg;
    document.getElementById("metaWorst").textContent = meta.worst;
    document.getElementById("metaSpace").textContent = meta.space;
  }

  function renderHistory(history) {
    historyEl.innerHTML = "";
    if (!history.length) {
      const li = document.createElement("li");
      li.textContent = "Aún no hay ejecuciones completadas.";
      historyEl.appendChild(li);
      return;
    }

    history.forEach((item) => {
      const li = document.createElement("li");
      const left = document.createElement("span");
      left.textContent = `${item.algo} (n=${item.size})`;
      const right = document.createElement("span");
      right.className = "mono";
      right.textContent = `${item.comparisons}c / ${item.swaps}s`;
      li.append(left, right);
      historyEl.appendChild(li);
    });
  }

  return { renderBars, renderStats, renderMeta, renderHistory };
})();
