import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const ExposureChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/risk/exposure/history")
      .then(res => setData(res.data));
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-semibold mb-4">Exposure Trend (USD)</h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="timestamp" hide />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="exposureUsd"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExposureChart;