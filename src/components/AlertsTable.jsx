import { useEffect, useState } from "react";
import api from "../api/axios";

const AlertsTable = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    api.get("/risk/alerts")
      .then(res => setAlerts(res.data));
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-semibold mb-4">Risk Alerts</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Currency</th>
            <th className="border p-2">Exposure</th>
            <th className="border p-2">Limit</th>
            <th className="border p-2">Message</th>
          </tr>
        </thead>

        <tbody>
          {alerts.map(a => (
            <tr key={a.id}>
              <td className="border p-2">{a.currency}</td>
              <td className="border p-2">{a.exposure}</td>
              <td className="border p-2">{a.limitValue}</td>
              <td className="border p-2 text-red-600">
                {a.message}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {alerts.length === 0 && (
        <p className="text-sm text-gray-500 mt-4">
          No alerts generated
        </p>
      )}
    </div>
  );
};

export default AlertsTable;