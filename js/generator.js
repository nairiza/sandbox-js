window.AlgoSandbox = window.AlgoSandbox || {};

window.AlgoSandbox.Generator = (function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function createArray(size, preset) {
    const arr = [];
    if (preset === "reversed") {
      for (let i = 0; i < size; i++) {
        arr.push(Math.max(5, Math.round(95 - (i * 85) / Math.max(1, size - 1))));
      }
      return arr;
    }

    if (preset === "nearly") {
      for (let i = 0; i < size; i++) {
        arr.push(Math.round(10 + (i * 85) / Math.max(1, size - 1)));
      }
      const swaps = Math.max(1, Math.floor(size * 0.15));
      for (let s = 0; s < swaps; s++) {
        const a = randInt(0, size - 1);
        const b = Math.min(size - 1, Math.max(0, a + randInt(-2, 2)));
        [arr[a], arr[b]] = [arr[b], arr[a]];
      }
      return arr;
    }

    if (preset === "fewUnique") {
      const palette = [15, 32, 50, 68, 88];
      for (let i = 0; i < size; i++) {
        arr.push(palette[randInt(0, palette.length - 1)]);
      }
      return arr;
    }

    for (let i = 0; i < size; i++) {
      arr.push(randInt(8, 99));
    }
    return arr;
  }

  return { createArray };
})();
