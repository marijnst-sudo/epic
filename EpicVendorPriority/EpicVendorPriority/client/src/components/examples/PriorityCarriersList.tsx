import PriorityCarriersList from '../PriorityCarriersList';

// todo: remove mock functionality
const mockCarriers = [
  { id: "1", name: "Rhenus", deliveries: 4545 },
  { id: "2", name: "DHL", deliveries: 2496 },
  { id: "3", name: "Dachser", deliveries: 2245 },
  { id: "4", name: "Alblas", deliveries: 1834 },
  { id: "5", name: "Weilke", deliveries: 1734 },
  { id: "6", name: "Wackler", deliveries: 1349 },
  { id: "7", name: "Gunes", deliveries: 1323 },
  { id: "8", name: "Salvat", deliveries: 1244 },
  { id: "9", name: "Fercam", deliveries: 1212 }
];

export default function PriorityCarriersListExample() {
  return (
    <div className="p-6">
      <PriorityCarriersList carriers={mockCarriers} />
    </div>
  );
}
