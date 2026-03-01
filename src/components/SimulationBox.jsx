import { useState } from "react";
import api from "../api/axios";

const SimulationBox = () => {
  const [currency, setCurrency] = useState("EUR");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("BUY");
  const [result, setResult] = useState(null);

  const simulate = async () => {
    const res = await api.post("/simulate", {
      currency,
      amount,
      type,
    });
    setResult(res.data);
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-semibold mb-4">What-If Simulation</h2>

      <div className="space-y-3">
        <select
          className="w-full border p-2"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option>EUR</option>
          <option>USD</option>
          <option>JPY</option>
        </select>

        <input
          type="number"
          className="w-full border p-2"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          className="w-full border p-2"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>BUY</option>
          <option>SELL</option>
        </select>

        <button
          onClick={simulate}
          className="w-full bg-purple-600 text-white py-2 rounded"
        >
          Simulate
        </button>

        {result && (
          <div className="mt-4 text-sm">
            <p>Current Exposure: {result.currentExposure}</p>
            <p>After Trade: {result.simulatedExposure}</p>
            <p className={result.breached ? "text-red-600" : "text-green-600"}>
              Limit Breach: {result.breached ? "YES" : "NO"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimulationBox;