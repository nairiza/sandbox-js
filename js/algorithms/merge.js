window.AlgoSandbox = window.AlgoSandbox || {};
window.AlgoSandbox.Algorithms = window.AlgoSandbox.Algorithms || {};

window.AlgoSandbox.Algorithms.merge = function* mergeSort(input) {
  const arr = [...input];

  function* merge(left, mid, right) {
    const leftPart = arr.slice(left, mid + 1);
    const rightPart = arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftPart.length && j < rightPart.length) {
      yield {
        array: [...arr],
        comparing: [left + i, mid + 1 + j],
        swapping: [],
        sorted: [],
        compInc: 1,
        swapInc: 0,
        message: `Fusionando [${left}..${right}]: comparando ${leftPart[i]} y ${rightPart[j]}.`
      };

      if (leftPart[i] <= rightPart[j]) {
        arr[k] = leftPart[i++];
      } else {
        arr[k] = rightPart[j++];
      }
      yield {
        array: [...arr],
        comparing: [],
        swapping: [k],
        sorted: [],
        compInc: 0,
        swapInc: 1,
        message: `Escribiendo ${arr[k]} en índice ${k}.`
      };
      k++;
    }

    while (i < leftPart.length) {
      arr[k] = leftPart[i++];
      yield {
        array: [...arr],
        comparing: [],
        swapping: [k],
        sorted: [],
        compInc: 0,
        swapInc: 1,
        message: `Copiando restante izquierdo ${arr[k]} en índice ${k}.`
      };
      k++;
    }

    while (j < rightPart.length) {
      arr[k] = rightPart[j++];
      yield {
        array: [...arr],
        comparing: [],
        swapping: [k],
        sorted: [],
        compInc: 0,
        swapInc: 1,
        message: `Copiando restante derecho ${arr[k]} en índice ${k}.`
      };
      k++;
    }
  }

  function* sort(left, right) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    yield* sort(left, mid);
    yield* sort(mid + 1, right);
    yield* merge(left, mid, right);
  }

  yield* sort(0, arr.length - 1);
  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: arr.length }, (_, idx) => idx),
    compInc: 0,
    swapInc: 0,
    message: "Merge Sort completado."
  };
};
