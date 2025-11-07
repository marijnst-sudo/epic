import CarrierTable from '../CarrierTable';

// todo: remove mock functionality
const mockCarriers = [
  {
    id: "1",
    name: "Express Logistics Ltd",
    logisticsType: "Express",
    marketLocation: "UK",
    feedFrequency: "Daily",
    volume: 9500,
    feedbackRate: 97.5,
    serviceProviderReliability: 98.2,
    missedLoadings: 2,
    spotFreightCarrier: "Yes",
    nonConformitiesY1: 1,
    nonConformitiesY7: 3,
    serviceTeams: 12,
    ods: 38,
    exportPercentage: 85.3,
    thermoPercentage: 28.5,
    adrPercentage: 15.2,
    multiModalPercentage: 42.8,
    etaCompleteness: 97.1,
    overallScore: 97.5,
    compliance: "Compliant",
    tier: "A"
  },
  {
    id: "2",
    name: "Swift Carriers GmbH",
    logisticsType: "Standard",
    marketLocation: "Germany",
    feedFrequency: "Weekly",
    volume: 5800,
    feedbackRate: 89.2,
    serviceProviderReliability: 90.5,
    missedLoadings: 5,
    spotFreightCarrier: "Occasional",
    nonConformitiesY1: 3,
    nonConformitiesY7: 8,
    serviceTeams: 8,
    ods: 22,
    exportPercentage: 68.4,
    thermoPercentage: 18.3,
    adrPercentage: 8.7,
    multiModalPercentage: 28.5,
    etaCompleteness: 88.3,
    overallScore: 89.2,
    compliance: "Compliant",
    tier: "B"
  },
  {
    id: "3",
    name: "Metro Distribution SA",
    logisticsType: "Metro",
    marketLocation: "France",
    feedFrequency: "Monthly",
    volume: 2850,
    feedbackRate: 75.3,
    serviceProviderReliability: 78.1,
    missedLoadings: 12,
    spotFreightCarrier: "No",
    nonConformitiesY1: 7,
    nonConformitiesY7: 15,
    serviceTeams: 5,
    ods: 14,
    exportPercentage: 45.2,
    thermoPercentage: 12.8,
    adrPercentage: 5.3,
    multiModalPercentage: 18.7,
    etaCompleteness: 72.5,
    overallScore: 75.3,
    compliance: "At Risk",
    tier: "C"
  }
];

export default function CarrierTableExample() {
  return (
    <CarrierTable 
      carriers={mockCarriers}
      onEdit={(carrier) => console.log('Edit carrier:', carrier)}
      onDelete={(id) => console.log('Delete carrier:', id)}
      onSendAction={(carrier, action) => console.log('Send action:', action, 'to', carrier.name)}
    />
  );
}
