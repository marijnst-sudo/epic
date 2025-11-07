import KPICard from '../KPICard';
import { TrendingUp } from 'lucide-react';

export default function KPICardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <KPICard
        title="Total Carriers"
        value={48}
        subtitle="Active in EMEA region"
        icon={TrendingUp}
        trend={{ value: 12, isPositive: true }}
      />
      <KPICard
        title="Avg Score"
        value="87.3%"
        subtitle="Across all carriers"
        icon={TrendingUp}
        trend={{ value: 3.2, isPositive: true }}
      />
    </div>
  );
}
