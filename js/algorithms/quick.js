window.AlgoSandbox = window.AlgoSandbox || {};
window.AlgoSandbox.Algorithms = window.AlgoSandbox.Algorithms || {};

window.AlgoSandbox.Algorithms.quick = function* quickSort(input) {
  const arr = [...input];
  const sortedSet = new Set();

  function* partition(low, high) {
    const pivotVal = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      yield {
        array: [...arr],
        comparing: [j, high],
        swapping: [],
        sorted: [...sortedSet],
        pivot: high,
        compInc: 1,
        swapInc: 0,
        message: `Comparando ${arr[j]} con pivote ${pivotVal}.`
      };

      if (arr[j] <= pivotVal) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          yield {
            array: [...arr],
            comparing: [],
            swapping: [i, j],
            sorted: [...sortedSet],
            pivot: high,
            compInc: 0,
            swapInc: 1,
            message: `Intercambiando índices ${i} y ${j}.`
          };
        }
      }
    }

    const pIdx = i + 1;
    if (pIdx !== high) {
      [arr[pIdx], arr[high]] = [arr[high], arr[pIdx]];
      yield {
        array: [...arr],
        comparing: [],
        swapping: [pIdx, high],
        sorted: [...sortedSet],
        pivot: pIdx,
        compInc: 0,
        swapInc: 1,
        message: `Colocando pivote ${pivotVal} en su índice final ${pIdx}.`
      };
    }
    sortedSet.add(pIdx);
    return pIdx;
  }

  function* sort(low, high) {
    if (low > high) return;
    if (low === high) {
      sortedSet.add(low);
      return;
    }
    const pIdx = yield* partition(low, high);
    yield* sort(low, pIdx - 1);
    yield* sort(pIdx + 1, high);
  }

  yield* sort(0, arr.length - 1);
  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: arr.length }, (_, idx) => idx),
    compInc: 0,
    swapInc: 0,
    message: "Quick Sort completado."
  };
};
