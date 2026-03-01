import { useEffect, useState } from "react";
import api from "../api/axios";

const ExposureCard = () => {
  const [exposure, setExposure] = useState(null);

  useEffect(() => {
    const fetchExposure = async () => {
      try {
        const res = await api.get("/risk/exposure");

        if (res.data.length > 0) {
          setExposure(res.data[0].exposureUsd);
        } else {
          setExposure(0);
        }

      } catch (error) {
        console.error("Error fetching exposure:", error);
      }
    };

    fetchExposure();
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow col-span-1">
      <h2 className="font-semibold mb-2">
        Current USD Exposure
      </h2>

      <p className="text-3xl font-bold text-green-600">
        {exposure !== null ? `$${exposure.toFixed(2)}` : "Loading..."}
      </p>

      <p className="text-sm text-gray-500 mt-2">
        Updated in real time via Kafka
      </p>
    </div>
  );
};

export default ExposureCard;