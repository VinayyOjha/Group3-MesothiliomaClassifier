export const modelResults = [
  {
    name: "NAIVE BAYES",
    accuracy: 96.6,
    kappa: 0.9178,
    roc: 0.972,
    errors: 11,
    confusion: [
      [224, 4],
      [7, 89],
    ],
  },
  {
    name: "LOGISTIC REGRESSION",
    accuracy: 99.38,
    kappa: 0.9853,
    roc: 0.999,
    errors: 2,
    confusion: [
      [226, 2],
      [0, 96],
    ],
  },
  {
    name: "RANDOM FOREST",
    accuracy: 100,
    kappa: 1.0,
    roc: 1.0,
    errors: 0,
    confusion: [
      [228, 0],
      [0, 96],
    ],
  },
]
