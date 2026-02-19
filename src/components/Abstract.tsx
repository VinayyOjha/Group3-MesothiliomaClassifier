const Abstract = () => {
  return (
    <div className="space-y-6 text-sm leading-7">
      <h2 className="text-2xl font-semibold">Abstract</h2>

      <p>
        This laboratory study investigates the application of supervised
        machine learning techniques for the classification of malignant
        mesothelioma using the Mesothelioma Disease Dataset. The dataset
        comprises{" "}
        <span className="font-semibold text-blue-600">
          324 patient instances
        </span>{" "}
        with{" "}
        <span className="font-semibold text-blue-600">
          34 clinical and laboratory attributes
        </span>
        . The objective of this study is to evaluate the predictive
        capability of multiple classification algorithms in distinguishing
        between diagnostic classes.
      </p>

      <p>
        The analysis was conducted using the WEKA data mining platform,
        employing 10-fold cross-validation to ensure robustness and
        generalizability of results. Three supervised classification models—
        Naive Bayes, Logistic Regression, and Random Forest—were implemented
        and comparatively evaluated using performance metrics including
        accuracy, Kappa statistic, precision, recall, F-measure, and ROC area.
      </p>

      <p>
        Experimental findings indicate that ensemble-based methods,
        particularly Random Forest, achieved superior classification
        performance. Logistic Regression demonstrated near-perfect predictive
        capability, while Naive Bayes provided strong baseline performance.
        These results highlight the discriminative strength of the dataset and
        validate the effectiveness of supervised learning approaches in
        medical diagnosis modeling.
      </p>

      <div className="pt-4 text-blue-500 underline space-x-4">
        <a href="#dataset">Dataset</a>
        <a href="#models">Models</a>
        <a href="#visualization">Results</a>
        <a href="#conclusion">Conclusion</a>
      </div>
    </div>
  )
}

export default Abstract
