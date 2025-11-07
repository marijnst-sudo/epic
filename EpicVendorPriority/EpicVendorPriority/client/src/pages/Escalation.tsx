import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, AlertTriangle, Clock, CheckCircle2 } from "lucide-react";

interface EscalationItem {
  id: string;
  carrierName: string;
  issueType: string;
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Resolved";
  createdDate: string;
  description: string;
}

// todo: remove mock functionality
const mockEscalations: EscalationItem[] = [
  {
    id: "1",
    carrierName: "Metro Distribution SA",
    issueType: "Delayed Deliveries",
    priority: "High",
    status: "Open",
    createdDate: "2025-01-15",
    description: "Consistent delays over 48 hours"
  },
  {
    id: "2",
    carrierName: "Alpine Freight IT",
    issueType: "Missing POD",
    priority: "Medium",
    status: "In Progress",
    createdDate: "2025-01-12",
    description: "Proof of delivery not submitted for 15 shipments"
  },
  {
    id: "3",
    carrierName: "Iberian Logistics ES",
    issueType: "Route Compliance",
    priority: "Medium",
    status: "Open",
    createdDate: "2025-01-10",
    description: "Not following approved routes"
  },
  {
    id: "4",
    carrierName: "Swift Carriers GmbH",
    issueType: "Communication",
    priority: "Low",
    status: "Resolved",
    createdDate: "2025-01-05",
    description: "Resolved: Updated contact information"
  }
];

export default function Escalation() {
  const [escalations, setEscalations] = useState<EscalationItem[]>(mockEscalations);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    carrierName: "",
    issueType: "",
    priority: "Medium" as "High" | "Medium" | "Low",
    description: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating escalation:", formData);
    const newEscalation: EscalationItem = {
      id: String(escalations.length + 1),
      ...formData,
      status: "Open",
      createdDate: new Date().toISOString().split('T')[0]
    };
    setEscalations([newEscalation, ...escalations]);
    setOpen(false);
    setFormData({
      carrierName: "",
      issueType: "",
      priority: "Medium",
      description: ""
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20";
      case "Medium": return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20";
      case "Low": return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open": return "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20";
      case "In Progress": return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20";
      case "Resolved": return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const openCount = escalations.filter(e => e.status === "Open").length;
  const inProgressCount = escalations.filter(e => e.status === "In Progress").length;
  const resolvedCount = escalations.filter(e => e.status === "Resolved").length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Open
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold font-mono" data-testid="text-open-count">
              {openCount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              In Progress
            </CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold font-mono" data-testid="text-in-progress-count">
              {inProgressCount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Resolved
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold font-mono" data-testid="text-resolved-count">
              {resolvedCount}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-xl font-semibold">Active Escalations</CardTitle>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-new-escalation">
                  <Plus className="mr-2 h-4 w-4" />
                  Start New Escalation
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Escalation</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="carrierName">Carrier Name *</Label>
                      <Input
                        id="carrierName"
                        value={formData.carrierName}
                        onChange={(e) => setFormData({ ...formData, carrierName: e.target.value })}
                        placeholder="Enter carrier name"
                        required
                        data-testid="input-escalation-carrier"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="issueType">Issue Type *</Label>
                      <Select
                        value={formData.issueType}
                        onValueChange={(value) => setFormData({ ...formData, issueType: value })}
                        required
                      >
                        <SelectTrigger id="issueType" data-testid="select-issue-type">
                          <SelectValue placeholder="Select issue type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Delayed Deliveries">Delayed Deliveries</SelectItem>
                          <SelectItem value="Missing POD">Missing POD</SelectItem>
                          <SelectItem value="Route Compliance">Route Compliance</SelectItem>
                          <SelectItem value="Communication">Communication</SelectItem>
                          <SelectItem value="Quality Issues">Quality Issues</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority *</Label>
                      <Select
                        value={formData.priority}
                        onValueChange={(value) => setFormData({ ...formData, priority: value as "High" | "Medium" | "Low" })}
                        required
                      >
                        <SelectTrigger id="priority" data-testid="select-priority">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="High">High</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="Low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe the issue in detail..."
                      rows={4}
                      required
                      data-testid="textarea-description"
                    />
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={() => setOpen(false)} data-testid="button-cancel">
                      Cancel
                    </Button>
                    <Button type="submit" data-testid="button-submit">
                      Create Escalation
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="font-semibold">Carrier</TableHead>
                  <TableHead className="font-semibold">Issue Type</TableHead>
                  <TableHead className="font-semibold">Priority</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Created</TableHead>
                  <TableHead className="font-semibold">Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {escalations.map((escalation, index) => (
                  <TableRow 
                    key={escalation.id}
                    className={index % 2 === 0 ? "bg-background" : "bg-muted/20"}
                    data-testid={`row-escalation-${escalation.id}`}
                  >
                    <TableCell className="font-medium">{escalation.carrierName}</TableCell>
                    <TableCell className="text-muted-foreground">{escalation.issueType}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-xs ${getPriorityColor(escalation.priority)}`}>
                        {escalation.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-xs ${getStatusColor(escalation.status)}`}>
                        {escalation.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{escalation.createdDate}</TableCell>
                    <TableCell className="text-muted-foreground text-sm max-w-xs truncate">
                      {escalation.description}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
