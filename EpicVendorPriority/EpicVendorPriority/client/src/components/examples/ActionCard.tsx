import ActionCard from '../ActionCard';
import { Users } from 'lucide-react';

export default function ActionCardExample() {
  return (
    <div className="p-6">
      <ActionCard
        title="Vendor Management"
        description="Manage carrier onboarding"
        icon={Users}
        buttonText="Onboard new carrier"
        onAction={() => console.log('Onboard clicked')}
      />
    </div>
  );
}
