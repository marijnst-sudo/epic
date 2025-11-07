import TierDistributionChart from '../TierDistributionChart';

// todo: remove mock functionality
const mockData = [
  { name: "Tier 1", value: 18, color: "hsl(142, 76%, 36%)" },
  { name: "Tier 2", value: 22, color: "hsl(35, 91%, 52%)" },
  { name: "Tier 3", value: 8, color: "hsl(0, 84%, 48%)" }
];

export default function TierDistributionChartExample() {
  return (
    <div className="p-6">
      <TierDistributionChart data={mockData} />
    </div>
  );
}
