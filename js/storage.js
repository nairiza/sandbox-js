window.AlgoSandbox = window.AlgoSandbox || {};

window.AlgoSandbox.Storage = (function () {
  const { STORAGE_KEY, MAX_HISTORY } = window.AlgoSandbox.CONFIG;

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function save(state) {
    try {
      const payload = {
        algorithm: state.algorithm,
        preset: state.preset,
        size: state.size,
        speed: state.speed,
        soundEnabled: state.soundEnabled,
        history: (state.history || []).slice(0, MAX_HISTORY)
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignorar errores de cuota o modo privado
    }
  }

  return { load, save };
})();
