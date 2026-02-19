const Dataset = () => {
  return (
    <div className="space-y-6 text-sm leading-7">
      <h2 className="text-2xl font-semibold">Dataset Description</h2>

      <p>
        The dataset used in this study is the Mesothelioma Disease Dataset,
        obtained from the UCI Machine Learning Repository. It consists of{" "}
        <span className="font-semibold text-blue-600">
          324 patient instances
        </span>{" "}
        with{" "}
        <span className="font-semibold text-blue-600">
          34 clinical and laboratory attributes
        </span>
        . The dataset is designed for binary classification and contains no
        missing values.
      </p>

      <p>
        The attributes include demographic information, asbestos exposure
        history, radiological findings, symptom duration, laboratory test
        results (WBC, LDH, CRP), and diagnostic indicators. The target
        variable represents the class of diagnosis.
      </p>

      {/* Source Citation Block */}
      <div className="border-l-4 border-blue-500 bg-gray-50 px-4 py-3 rounded-md">
        <p className="font-medium">Data Source</p>
        <p>
          UCI Machine Learning Repository – Mesothelioma’s Disease Data Set.
        </p>
        <a
          href="https://archive.ics.uci.edu/dataset/351/mesothelioma+s+disease+data+set"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline break-all"
        >
          https://archive.ics.uci.edu/dataset/351/mesothelioma+s+disease+data+set
        </a>
      </div>
    </div>
  )
}

export default Dataset
