import PendingTradesTable from "../components/PendingTradesTable";
import ExposureCard from "../components/ExposureCard";
import AlertsTable from "../components/AlertsTable";
import ExposureChart from "../components/ExposureChart";
import AlertChart from "../components/AlertChart";
import PredictionCard from "../components/PredictionCard";
const RiskDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        Risk Manager Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ExposureCard />
      </div>


      <div className="mt-8">
        <PendingTradesTable />
      </div>

      <div className="mt-8">
        <AlertsTable />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
  <ExposureChart />
  <AlertChart />
  <PredictionCard />
</div>
      </div>
    </div>
  );
};

export default RiskDashboard;