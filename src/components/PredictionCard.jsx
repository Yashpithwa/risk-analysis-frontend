import { useEffect, useState } from "react";
import api from "../api/axios";

const PredictionCard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/risk/predict")
      .then(res => setData(res.data));
  }, []);

  if (!data) return null;

  const isRisky =
    data.predictedExposureUsd > data.currentExposureUsd;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-semibold mb-4">Exposure Prediction</h2>

      <p>Current: ${data.currentExposureUsd}</p>
      <p>Predicted (30–60 min): ${data.predictedExposureUsd}</p>

      <p
        className={`mt-2 font-semibold ${
          isRisky ? "text-red-600" : "text-green-600"
        }`}
      >
        {isRisky ? "Risk Increasing" : "Stable"}
      </p>
    </div>
  );
};

export default PredictionCard;