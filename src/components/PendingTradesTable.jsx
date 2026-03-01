import { useEffect, useState } from "react";
import api from "../api/axios";

const PendingTradesTable = () => {
  const [trades, setTrades] = useState([]);

  const loadTrades = () => {
    api.get("/risk/trades/pending")
      .then(res => setTrades(res.data));
  };

  useEffect(() => {
    loadTrades();
  }, []);

  const approve = async (id) => {
    await api.post(`/risk/trades/${id}/approve`);
    loadTrades();
  };

  const reject = async (id) => {
    await api.post(`/risk/trades/${id}/reject`);
    loadTrades();
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-semibold mb-4">Pending Trades</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Trader</th>
            <th className="border p-2">Currency</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {trades.map(t => (
            <tr key={t.id}>
              <td className="border p-2">{t.createdBy}</td>
              <td className="border p-2">{t.currency}</td>
              <td className="border p-2">{t.amount}</td>
              <td className="border p-2">{t.type}</td>
              <td className="border p-2 space-x-2">
                <button
                  onClick={() => approve(t.id)}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Approve
                </button>
                <button
                  onClick={() => reject(t.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {trades.length === 0 && (
        <p className="text-sm text-gray-500 mt-4">
          No pending trades
        </p>
      )}
    </div>
  );
};

export default PendingTradesTable;