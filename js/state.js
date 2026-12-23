window.AlgoSandbox = window.AlgoSandbox || {};

window.AlgoSandbox.State = (function () {
  const { DEFAULT_SIZE, DEFAULT_SPEED } = window.AlgoSandbox.CONFIG;

  const state = {
    algorithm: "bubble",
    preset: "random",
    size: DEFAULT_SIZE,
    speed: DEFAULT_SPEED,
    soundEnabled: false,
    baseArray: [],
    currentArray: [],
    generator: null,
    isRunning: false,
    isFinished: false,
    runId: 0,
    comparisons: 0,
    swaps: 0,
    steps: 0,
    startedAt: 0,
    elapsedMs: 0,
    history: []
  };

  function resetMetrics() {
    state.comparisons = 0;
    state.swaps = 0;
    state.steps = 0;
    state.elapsedMs = 0;
    state.startedAt = 0;
    state.isFinished = false;
    state.generator = null;
  }

  function invalidateRun() {
    state.runId += 1;
    state.isRunning = false;
  }

  function getDelayMs() {
    // Velocidad 1..100 -> 420ms..8ms
    const ratio = (100 - state.speed) / 99;
    return Math.round(8 + ratio * ratio * 412);
  }

  return { state, resetMetrics, invalidateRun, getDelayMs };
})();
