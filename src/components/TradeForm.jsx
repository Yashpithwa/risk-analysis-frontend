import { useState } from "react";
import api from "../api/axios";

const TradeForm = () => {
  const [currency, setCurrency] = useState("EUR");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("BUY");

  const submitTrade = async (e) => {
    e.preventDefault();

    await api.post("/trader/trades", {
      currency,
      amount,
      type,
    });

    alert("Trade submitted for approval");
    setAmount("");
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-semibold mb-4">Create Trade</h2>

      <form onSubmit={submitTrade} className="space-y-4">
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

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Submit Trade
        </button>
      </form>
    </div>
  );
};

export default TradeForm;