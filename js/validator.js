window.AlgoSandbox = window.AlgoSandbox || {};

window.AlgoSandbox.Validator = (function () {
  const { MIN_SIZE, MAX_SIZE, MIN_VAL, MAX_VAL } = window.AlgoSandbox.CONFIG;

  function clampInt(raw, min, max, fallback) {
    const n = Number.parseInt(raw, 10);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function parseCustomArray(rawText) {
    if (typeof rawText !== "string" || !rawText.trim()) {
      return { ok: false, error: "Ingresa números separados por comas (ej. 12, 45, 7, 89, 23)." };
    }

    const tokens = rawText.split(/[\s,;]+/).filter(Boolean);
    if (tokens.length < MIN_SIZE || tokens.length > MAX_SIZE) {
      return {
        ok: false,
        error: `El arreglo debe tener entre ${MIN_SIZE} y ${MAX_SIZE} números (recibidos: ${tokens.length}).`
      };
    }

    const parsed = [];
    for (const token of tokens) {
      if (!/^-?\d+$/.test(token)) {
        return { ok: false, error: `Valor inválido detectado: "${token}". Usa solo enteros.` };
      }
      const num = Number.parseInt(token, 10);
      if (num < MIN_VAL || num > MAX_VAL) {
        return { ok: false, error: `Cada número debe estar entre ${MIN_VAL} y ${MAX_VAL}.` };
      }
      parsed.push(num);
    }

    return { ok: true, data: parsed, error: "" };
  }

  function validateTarget(rawValue) {
    if (rawValue === "" || rawValue === null || rawValue === undefined) {
      return { ok: false, error: "Ingresa un número objetivo para iniciar la búsqueda." };
    }
    const num = Number.parseInt(String(rawValue), 10);
    if (!Number.isFinite(num) || num < MIN_VAL || num > MAX_VAL) {
      return { ok: false, error: `El objetivo debe ser un entero entre ${MIN_VAL} y ${MAX_VAL}.` };
    }
    return { ok: true, value: num, error: "" };
  }

  return { clampInt, parseCustomArray, validateTarget };
})();
