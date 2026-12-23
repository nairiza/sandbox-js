window.AlgoSandbox = window.AlgoSandbox || {};

window.AlgoSandbox.Audio = (function () {
  let ctx = null;

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
    } catch (_) {
      ctx = null;
    }
    return ctx;
  }

  function playTone(value, maxValue, isSwap) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    try {
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const norm = Math.max(0.05, Math.min(1, value / Math.max(1, maxValue)));
      osc.type = isSwap ? "triangle" : "sine";
      osc.frequency.setValueAtTime(200 + norm * 520, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.055);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.06);
    } catch (_) {
      // Silencioso si el navegador bloquea Web Audio
    }
  }

  return { playTone };
})();
