window.AlgoSandbox = window.AlgoSandbox || {};
window.AlgoSandbox.Algorithms = window.AlgoSandbox.Algorithms || {};

window.AlgoSandbox.Algorithms.insertion = function* insertionSort(input) {
  const arr = [...input];
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    while (j >= 0) {
      yield {
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        pivot: i,
        compInc: 1,
        swapInc: 0,
        message: `Comparando clave ${key} con ${arr[j]} en índice ${j}.`
      };

      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        yield {
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [],
          compInc: 0,
          swapInc: 1,
          message: `Desplazando ${arr[j]} hacia la derecha.`
        };
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    yield {
      array: [...arr],
      comparing: [],
      swapping: [j + 1],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      compInc: 0,
      swapInc: 1,
      message: `Insertando ${key} en la posición ${j + 1}.`
    };
  }

  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    compInc: 0,
    swapInc: 0,
    message: "Insertion Sort completado."
  };
};
