window.AlgoSandbox = window.AlgoSandbox || {};

window.AlgoSandbox.CONFIG = {
  MIN_SIZE: 5,
  MAX_SIZE: 60,
  MIN_VAL: 1,
  MAX_VAL: 999,
  DEFAULT_SIZE: 24,
  DEFAULT_SPEED: 65,
  MAX_HISTORY: 12,
  STORAGE_KEY: "algo_sandbox_js_v1",
  ALGORITHMS: {
    bubble: {
      name: "Bubble Sort",
      type: "sort",
      best: "O(n)",
      avg: "O(n²)",
      worst: "O(n²)",
      space: "O(1)",
      desc: "Compara pares adyacentes e intercambia los que están desordenados hasta que los mayores flotan al final."
    },
    selection: {
      name: "Selection Sort",
      type: "sort",
      best: "O(n²)",
      avg: "O(n²)",
      worst: "O(n²)",
      space: "O(1)",
      desc: "Busca repetidamente el elemento mínimo de la zona no ordenada y lo coloca al inicio."
    },
    insertion: {
      name: "Insertion Sort",
      type: "sort",
      best: "O(n)",
      avg: "O(n²)",
      worst: "O(n²)",
      space: "O(1)",
      desc: "Construye el arreglo ordenado de izquierda a derecha insertando cada nuevo elemento en su posición correcta."
    },
    merge: {
      name: "Merge Sort",
      type: "sort",
      best: "O(n log n)",
      avg: "O(n log n)",
      worst: "O(n log n)",
      space: "O(n)",
      desc: "Divide el arreglo en mitades recursivamente y luego fusiona las mitades ya ordenadas."
    },
    quick: {
      name: "Quick Sort",
      type: "sort",
      best: "O(n log n)",
      avg: "O(n log n)",
      worst: "O(n²)",
      space: "O(log n)",
      desc: "Elige un pivote y particiona los elementos menores a su izquierda y mayores a su derecha."
    },
    linear: {
      name: "Búsqueda Lineal",
      type: "search",
      best: "O(1)",
      avg: "O(n)",
      worst: "O(n)",
      space: "O(1)",
      desc: "Recorre el arreglo elemento por elemento hasta encontrar el objetivo o llegar al final."
    },
    binary: {
      name: "Búsqueda Binaria",
      type: "search",
      best: "O(1)",
      avg: "O(log n)",
      worst: "O(log n)",
      space: "O(1)",
      desc: "Divide el rango de búsqueda ordenado a la mitad en cada paso descartando la mitad imposible."
    }
  }
};
