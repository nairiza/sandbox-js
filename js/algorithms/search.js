window.AlgoSandbox = window.AlgoSandbox || {};
window.AlgoSandbox.Algorithms = window.AlgoSandbox.Algorithms || {};

window.AlgoSandbox.Algorithms.linear = function* linearSearch(input, target) {
  const arr = [...input];

  for (let i = 0; i < arr.length; i++) {
    yield {
      array: [...arr],
      comparing: [i],
      swapping: [],
      sorted: [],
      compInc: 1,
      swapInc: 0,
      message: `Revisando índice ${i}: ¿${arr[i]} === ${target}?`
    };

    if (arr[i] === target) {
      yield {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [],
        found: i,
        compInc: 0,
        swapInc: 0,
        message: `Objetivo ${target} encontrado en el índice ${i}.`
      };
      return;
    }
  }

  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: [],
    discarded: Array.from({ length: arr.length }, (_, idx) => idx),
    compInc: 0,
    swapInc: 0,
    message: `Objetivo ${target} no se encuentra en el arreglo.`
  };
};

window.AlgoSandbox.Algorithms.binary = function* binarySearch(input, target) {
  const arr = [...input];
  let isSorted = true;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i - 1] > arr[i]) {
      isSorted = false;
      break;
    }
  }

  if (!isSorted) {
    arr.sort((a, b) => a - b);
    yield {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: [],
      compInc: 0,
      swapInc: 0,
      message: "Arreglo ordenado automáticamente como prerrequisito para Búsqueda Binaria."
    };
  }

  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const discarded = [];
    for (let i = 0; i < arr.length; i++) {
      if (i < low || i > high) discarded.push(i);
    }

    yield {
      array: [...arr],
      comparing: [mid],
      swapping: [],
      sorted: [],
      pivot: mid,
      discarded,
      compInc: 1,
      swapInc: 0,
      message: `Rango [${low}..${high}] -> centro ${mid} (${arr[mid]}) frente a ${target}.`
    };

    if (arr[mid] === target) {
      yield {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [],
        found: mid,
        discarded,
        compInc: 0,
        swapInc: 0,
        message: `Objetivo ${target} encontrado en el índice ${mid}.`
      };
      return;
    }

    if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: [],
    discarded: Array.from({ length: arr.length }, (_, idx) => idx),
    compInc: 0,
    swapInc: 0,
    message: `Objetivo ${target} no encontrado tras agotar los rangos.`
  };
};
