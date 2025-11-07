import AddCarrierDialog from '../AddCarrierDialog';

export default function AddCarrierDialogExample() {
  return (
    <div className="p-6">
      <AddCarrierDialog onAdd={(carrier) => console.log('Carrier added:', carrier)} />
    </div>
  );
}
