(function () {
  const { CONFIG, Validator, State, Generator, Audio, Algorithms, Renderer, Storage } = window.AlgoSandbox;
  const { state } = State;

  const els = {
    algoSelect: document.getElementById("algoSelect"),
    presetSelect: document.getElementById("presetSelect"),
    sizeRange: document.getElementById("sizeRange"),
    sizeValue: document.getElementById("sizeValue"),
    speedRange: document.getElementById("speedRange"),
    speedValue: document.getElementById("speedValue"),
    targetGroup: document.getElementById("targetGroup"),
    targetInput: document.getElementById("targetInput"),
    customInput: document.getElementById("customInput"),
    applyCustomBtn: document.getElementById("applyCustomBtn"),
    soundToggle: document.getElementById("soundToggle"),
    errorBanner: document.getElementById("errorBanner"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    stepBtn: document.getElementById("stepBtn"),
    resetBtn: document.getElementById("resetBtn"),
    generateBtn: document.getElementById("generateBtn"),
    clearHistoryBtn: document.getElementById("clearHistoryBtn")
  };

  function showError(msg) {
    if (!msg) {
      els.errorBanner.textContent = "";
      els.errorBanner.classList.add("hidden");
      return;
    }
    els.errorBanner.textContent = msg;
    els.errorBanner.classList.remove("hidden");
  }

  function syncControls() {
    const meta = CONFIG.ALGORITHMS[state.algorithm];
    const isSearch = meta && meta.type === "search";
    els.targetGroup.classList.toggle("hidden", !isSearch);
    els.playPauseBtn.textContent = state.isRunning ? "Pausar" : (state.generator && !state.isFinished ? "Reanudar" : "Iniciar");
    els.stepBtn.disabled = state.isRunning;
    Renderer.renderMeta(state.algorithm);
  }

  function loadNewArray(customArray) {
    State.invalidateRun();
    State.resetMetrics();
    showError("");

    const arr = customArray ? [...customArray] : Generator.createArray(state.size, state.preset);
    state.baseArray = [...arr];
    state.currentArray = [...arr];

    if (!els.targetInput.value && arr.length) {
      els.targetInput.value = String(arr[Math.floor(arr.length / 2)]);
    }

    Renderer.renderBars({
      array: state.currentArray,
      message: "Arreglo listo. Pulsa Iniciar o Paso."
    });
    Renderer.renderStats(state);
    syncControls();
  }

  function initGenerator() {
    const fn = Algorithms[state.algorithm];
    if (typeof fn !== "function") {
      showError("Algoritmo no disponible.");
      return false;
    }

    const meta = CONFIG.ALGORITHMS[state.algorithm];
    if (meta.type === "search") {
      const check = Validator.validateTarget(els.targetInput.value);
      if (!check.ok) {
        showError(check.error);
        return false;
      }
      showError("");
      state.generator = fn(state.baseArray, check.value);
    } else {
      showError("");
      state.generator = fn(state.baseArray);
    }
    state.startedAt = performance.now();
    return true;
  }

  function executeSingleStep() {
    if (state.isFinished) {
      State.resetMetrics();
    }
    if (!state.generator && !initGenerator()) {
      return false;
    }

    const next = state.generator.next();
    if (next.done) {
      state.isFinished = true;
      state.isRunning = false;
      syncControls();
      return false;
    }

    const step = next.value;
    state.currentArray = step.array;
    state.comparisons += step.compInc || 0;
    state.swaps += step.swapInc || 0;
    state.steps += 1;
    state.elapsedMs = performance.now() - state.startedAt;

    Renderer.renderBars(step);
    Renderer.renderStats(state);

    if (state.soundEnabled && step.array.length) {
      const idx = (step.swapping && step.swapping[0]) ?? (step.comparing && step.comparing[0]);
      if (idx !== undefined && step.array[idx] !== undefined) {
        Audio.playTone(step.array[idx], Math.max(...step.array), Boolean(step.swapping && step.swapping.length));
      }
    }

    // Verificar si el siguiente paso finaliza el generador
    if (step.message && (step.message.includes("completado") || step.message.includes("encontrado") || step.message.includes("no se encuentra"))) {
      state.isFinished = true;
      state.isRunning = false;
      state.history.unshift({
        algo: CONFIG.ALGORITHMS[state.algorithm].name,
        size: state.baseArray.length,
        comparisons: state.comparisons,
        swaps: state.swaps
      });
      state.history = state.history.slice(0, CONFIG.MAX_HISTORY);
      Storage.save(state);
      Renderer.renderHistory(state.history);
      syncControls();
      return false;
    }

    return true;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function runLoop() {
    const myRunId = state.runId;
    while (state.isRunning && state.runId === myRunId) {
      const keepGoing = executeSingleStep();
      if (!keepGoing) break;
      await sleep(State.getDelayMs());
    }
  }

  function togglePlayPause() {
    if (state.isRunning) {
      State.invalidateRun();
      syncControls();
      return;
    }

    if (state.isFinished) {
      State.resetMetrics();
    }
    if (!state.generator && !initGenerator()) {
      return;
    }

    state.runId += 1;
    state.isRunning = true;
    syncControls();
    runLoop();
  }

  function bindEvents() {
    els.algoSelect.addEventListener("change", (e) => {
      state.algorithm = e.target.value;
      Storage.save(state);
      loadNewArray(state.baseArray);
    });

    els.presetSelect.addEventListener("change", (e) => {
      state.preset = e.target.value;
      Storage.save(state);
      loadNewArray();
    });

    els.sizeRange.addEventListener("input", (e) => {
      state.size = Validator.clampInt(e.target.value, CONFIG.MIN_SIZE, CONFIG.MAX_SIZE, CONFIG.DEFAULT_SIZE);
      els.sizeValue.textContent = String(state.size);
      Storage.save(state);
      loadNewArray();
    });

    els.speedRange.addEventListener("input", (e) => {
      state.speed = Validator.clampInt(e.target.value, 1, 100, CONFIG.DEFAULT_SPEED);
      els.speedValue.textContent = `${state.speed}%`;
      Storage.save(state);
    });

    els.soundToggle.addEventListener("change", (e) => {
      state.soundEnabled = Boolean(e.target.checked);
      Storage.save(state);
    });

    els.applyCustomBtn.addEventListener("click", () => {
      const res = Validator.parseCustomArray(els.customInput.value);
      if (!res.ok) {
        showError(res.error);
        return;
      }
      state.size = res.data.length;
      els.sizeRange.value = String(state.size);
      els.sizeValue.textContent = String(state.size);
      loadNewArray(res.data);
    });

    els.playPauseBtn.addEventListener("click", togglePlayPause);

    els.stepBtn.addEventListener("click", () => {
      if (!state.isRunning) {
        executeSingleStep();
        syncControls();
      }
    });

    els.resetBtn.addEventListener("click", () => loadNewArray(state.baseArray));
    els.generateBtn.addEventListener("click", () => loadNewArray());

    els.clearHistoryBtn.addEventListener("click", () => {
      state.history = [];
      Storage.save(state);
      Renderer.renderHistory(state.history);
    });

    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key.toLowerCase() === "n" && !state.isRunning) {
        executeSingleStep();
        syncControls();
      } else if (e.key.toLowerCase() === "r") {
        loadNewArray(state.baseArray);
      }
    });
  }

  function bootstrap() {
    const saved = Storage.load();
    if (saved) {
      if (CONFIG.ALGORITHMS[saved.algorithm]) state.algorithm = saved.algorithm;
      if (["random", "nearly", "reversed", "fewUnique"].includes(saved.preset)) state.preset = saved.preset;
      state.size = Validator.clampInt(saved.size, CONFIG.MIN_SIZE, CONFIG.MAX_SIZE, CONFIG.DEFAULT_SIZE);
      state.speed = Validator.clampInt(saved.speed, 1, 100, CONFIG.DEFAULT_SPEED);
      state.soundEnabled = Boolean(saved.soundEnabled);
      if (Array.isArray(saved.history)) state.history = saved.history;
    }

    els.algoSelect.value = state.algorithm;
    els.presetSelect.value = state.preset;
    els.sizeRange.value = String(state.size);
    els.sizeValue.textContent = String(state.size);
    els.speedRange.value = String(state.speed);
    els.speedValue.textContent = `${state.speed}%`;
    els.soundToggle.checked = state.soundEnabled;

    Renderer.renderHistory(state.history);
    bindEvents();
    loadNewArray();
  }

  bootstrap();
})();
