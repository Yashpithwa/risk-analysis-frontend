import { useEffect, useState } from "react";
import api from "../api/axios";

const TradeTable = () => {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        const res = await api.get("/trader/trades/my");
        setTrades(res.data);
      } catch (err) {
        console.error("Error fetching trades:", err);
      }
    };

    fetchTrades();
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-semibold mb-4">My Trades</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Currency</th>
            <th className="p-2 border">Amount</th>
            <th className="p-2 border">Type</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>

        <tbody>
          {trades.map((t) => (
            <tr key={t.id}>
              <td className="p-2 border">{t.currency}</td>
              <td className="p-2 border">{t.amount}</td>
              <td className="p-2 border">{t.type}</td>
              <td className="p-2 border">
                <span
                  className={`px-2 py-1 rounded text-white text-sm ${
                    t.status === "PENDING"
                      ? "bg-yellow-500"
                      : t.status === "APPROVED"
                      ? "bg-green-600"
                      : "bg-red-500"
                  }`}
                >
                  {t.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TradeTable;