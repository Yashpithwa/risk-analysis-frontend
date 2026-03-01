import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const AlertChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/risk/alerts/stats")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setData(res.data);
        } else {
          setData([]);
        }
      })
      .catch((err) => {
        console.error("API Error:", err);
        setData([]);
      });
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-semibold mb-4">Alert Frequency</h2>

      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="currency" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-gray-500">No alerts available</p>
      )}
    </div>
  );
};

export default AlertChart;