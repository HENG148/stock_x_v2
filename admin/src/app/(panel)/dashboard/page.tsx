import { OverviewKpi } from "@/src/features/overview";
import AnalyticsPage from "../analytics/page";

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-gray-900">Dashboard Overview</h1>
      <OverviewKpi />
      <AnalyticsPage />
    </div>
  );
}