window.AlgoSandbox = window.AlgoSandbox || {};
window.AlgoSandbox.Algorithms = window.AlgoSandbox.Algorithms || {};

window.AlgoSandbox.Algorithms.bubble = function* bubbleSort(input) {
  const arr = [...input];
  const n = arr.length;
  const sorted = [];

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      yield {
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        compInc: 1,
        swapInc: 0,
        message: `Comparando índices ${j} (${arr[j]}) y ${j + 1} (${arr[j + 1]}).`
      };

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        yield {
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [...sorted],
          compInc: 0,
          swapInc: 1,
          message: `Intercambiando ${arr[j + 1]} y ${arr[j]}.`
        };
      }
    }
    sorted.push(n - i - 1);
    if (!swapped) {
      for (let k = 0; k < n - i - 1; k++) sorted.push(k);
      break;
    }
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: allSorted,
    compInc: 0,
    swapInc: 0,
    message: "Bubble Sort completado."
  };
};
