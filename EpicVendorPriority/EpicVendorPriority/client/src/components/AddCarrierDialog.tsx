import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";

interface CarrierFormData {
  name: string;
  logisticsType: string;
  marketLocation: string;
  feedFrequency: string;
  compliance: string;
}

interface AddCarrierDialogProps {
  onAdd?: (carrier: CarrierFormData) => void;
}

export default function AddCarrierDialog({ onAdd }: AddCarrierDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<CarrierFormData>({
    name: "",
    logisticsType: "",
    marketLocation: "",
    feedFrequency: "",
    compliance: "Compliant"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Adding carrier:", formData);
    onAdd?.(formData);
    setOpen(false);
    setFormData({
      name: "",
      logisticsType: "",
      marketLocation: "",
      feedFrequency: "",
      compliance: "Compliant"
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="button-add-carrier">
          <Plus className="mr-2 h-4 w-4" />
          Add Carrier
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Carrier</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Carrier Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter carrier name"
                required
                data-testid="input-carrier-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="logisticsType">Logistics Type *</Label>
              <Select
                value={formData.logisticsType}
                onValueChange={(value) => setFormData({ ...formData, logisticsType: value })}
                required
              >
                <SelectTrigger id="logisticsType" data-testid="select-logistics-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Express">Express</SelectItem>
                  <SelectItem value="Standard">Standard</SelectItem>
                  <SelectItem value="Metro">Metro</SelectItem>
                  <SelectItem value="Regional">Regional</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="marketLocation">Market Location *</Label>
              <Select
                value={formData.marketLocation}
                onValueChange={(value) => setFormData({ ...formData, marketLocation: value })}
                required
              >
                <SelectTrigger id="marketLocation" data-testid="select-market-location">
                  <SelectValue placeholder="Select market" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="UK">UK</SelectItem>
                  <SelectItem value="Germany">Germany</SelectItem>
                  <SelectItem value="France">France</SelectItem>
                  <SelectItem value="Spain">Spain</SelectItem>
                  <SelectItem value="Italy">Italy</SelectItem>
                  <SelectItem value="Netherlands">Netherlands</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="feedFrequency">Feed Frequency *</Label>
              <Select
                value={formData.feedFrequency}
                onValueChange={(value) => setFormData({ ...formData, feedFrequency: value })}
                required
              >
                <SelectTrigger id="feedFrequency" data-testid="select-feed-frequency">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Real-time">Real-time</SelectItem>
                  <SelectItem value="Hourly">Hourly</SelectItem>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="compliance">Compliance Status</Label>
              <Select
                value={formData.compliance}
                onValueChange={(value) => setFormData({ ...formData, compliance: value })}
              >
                <SelectTrigger id="compliance" data-testid="select-compliance">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Compliant">Compliant</SelectItem>
                  <SelectItem value="At Risk">At Risk</SelectItem>
                  <SelectItem value="Non-Compliant">Non-Compliant</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} data-testid="button-cancel">
              Cancel
            </Button>
            <Button type="submit" data-testid="button-submit">
              Add Carrier
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
