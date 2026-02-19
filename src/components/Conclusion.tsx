const Conclusion = () => {
  return (
    <div className="space-y-6 text-sm leading-7">
      <h2 className="text-2xl font-semibold">Conclusion</h2>

      <p>
        This study evaluated the performance of multiple supervised learning
        algorithms on the Mesothelioma Disease Dataset using the WEKA data
        mining framework. The objective was to assess the predictive
        capability of classification techniques in distinguishing diagnostic
        categories based on clinical and laboratory attributes.
      </p>

      <p>
        Experimental analysis using stratified 10-fold cross-validation
        demonstrated that ensemble-based methods, particularly Random Forest,
        achieved the highest classification performance. Logistic Regression
        also exhibited near-perfect predictive accuracy, while Naive Bayes
        provided strong baseline performance under probabilistic assumptions.
        Comparative evaluation using accuracy, Kappa statistic, ROC area,
        precision, recall, and confusion matrix analysis confirmed the
        robustness of the models.
      </p>

      <p>
        The consistently high performance across all evaluated models suggests
        that the dataset contains highly discriminative features and minimal
        class overlap. These findings highlight the effectiveness of supervised
        learning approaches in medical diagnosis modeling and reinforce the
        importance of comparative algorithmic evaluation in data mining
        workflows.
      </p>

      <p>
        Future work may involve feature importance analysis, dimensionality
        reduction, or external validation using independent datasets to
        further assess model generalizability.
      </p>
    </div>
  )
}

export default Conclusion
