import TradeForm from "../components/TradeForm";
import TradeTable from "../components/TradeTable";
import SimulationBox from "../components/SimulationBox";

const TraderDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        Trader Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TradeForm />
        <SimulationBox />
      </div>

      <div className="mt-8">
        <TradeTable />
      </div>
    </div>
  );
};

export default TraderDashboard;