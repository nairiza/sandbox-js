window.AlgoSandbox = window.AlgoSandbox || {};
window.AlgoSandbox.Algorithms = window.AlgoSandbox.Algorithms || {};

window.AlgoSandbox.Algorithms.selection = function* selectionSort(input) {
  const arr = [...input];
  const n = arr.length;
  const sorted = [];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      yield {
        array: [...arr],
        comparing: [minIdx, j],
        swapping: [],
        sorted: [...sorted],
        pivot: minIdx,
        compInc: 1,
        swapInc: 0,
        message: `Buscando mínimo desde índice ${i}: comparando ${arr[j]} con mínimo actual ${arr[minIdx]}.`
      };
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      yield {
        array: [...arr],
        comparing: [],
        swapping: [i, minIdx],
        sorted: [...sorted],
        compInc: 0,
        swapInc: 1,
        message: `Colocando mínimo ${arr[i]} en la posición ${i}.`
      };
    }
    sorted.push(i);
  }

  sorted.push(n - 1);
  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: [...sorted],
    compInc: 0,
    swapInc: 0,
    message: "Selection Sort completado."
  };
};
