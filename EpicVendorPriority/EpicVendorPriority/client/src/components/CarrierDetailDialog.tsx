import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  BarChart3, 
  Users, 
  History, 
  Building2, 
  Info, 
  Phone, 
  Mail, 
  Calendar,
  TrendingUp,
  ExternalLink,
  Edit,
  Trash2,
  Plus
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { CarrierData } from "./CarrierTable";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CarrierDetailDialogProps {
  carrier: CarrierData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// todo: remove mock functionality
const generateKPIHistory = (baseValue: number, variance: number = 5) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map(month => ({
    month,
    value: parseFloat((baseValue + (Math.random() - 0.5) * variance).toFixed(1))
  }));
};

export default function CarrierDetailDialog({ carrier, open, onOpenChange }: CarrierDetailDialogProps) {
  const [editingInfo, setEditingInfo] = useState(false);
  const [companyInfo, setCompanyInfo] = useState("Leading logistics provider operating across EMEA region with specialized expertise in express and standard freight solutions. Established infrastructure with advanced tracking capabilities and commitment to sustainable transport solutions.");

  if (!carrier) return null;

  // todo: remove mock functionality
  const contacts = [
    {
      id: "1",
      name: "John Smith",
      type: "Operational",
      role: "Team Lead",
      email: "john.smith@carrier.com",
      phone: "+44 20 1234 5678",
      lastUpdated: "2025-01-15"
    },
    {
      id: "2",
      name: "Sarah Johnson",
      type: "Commercial",
      role: "Sales Manager",
      email: "sarah.j@carrier.com",
      phone: "+44 20 1234 5679",
      lastUpdated: "2025-01-10"
    },
    {
      id: "3",
      name: "Operations Team",
      type: "Operational",
      role: "General Mailbox",
      email: "operations@carrier.com",
      phone: "+44 20 1234 5680",
      lastUpdated: "2024-12-20"
    },
    {
      id: "4",
      name: "Mike Brown",
      type: "Operational",
      role: "Dispatcher",
      email: "mike.brown@carrier.com",
      phone: "+44 20 1234 5681",
      lastUpdated: "2025-01-08"
    }
  ];

  // todo: remove mock functionality
  const logs = [
    {
      id: "1",
      type: "Meeting",
      action: "Monthly Performance Review",
      date: "2025-01-20",
      time: "14:00",
      user: "Admin User"
    },
    {
      id: "2",
      type: "Email",
      action: "Quarterly KPI Report Sent",
      date: "2025-01-15",
      time: "09:30",
      user: "System"
    },
    {
      id: "3",
      type: "Meeting",
      action: "Escalation Discussion",
      date: "2025-01-10",
      time: "11:00",
      user: "Admin User"
    },
    {
      id: "4",
      type: "Email",
      action: "Personal KPI Email Sent",
      date: "2025-01-05",
      time: "08:15",
      user: "System"
    },
    {
      id: "5",
      type: "Meeting",
      action: "Contract Renewal Meeting",
      date: "2024-12-28",
      time: "15:30",
      user: "Admin User"
    }
  ];

  // todo: remove mock functionality
  const organizationEntities = [
    {
      id: "1",
      name: carrier.name,
      market: carrier.marketLocation,
      volume: carrier.volume,
      score: carrier.overallScore,
      isCurrent: true
    },
    {
      id: "2",
      name: `${carrier.name.split(' ')[0]} Romania`,
      market: "Romania",
      volume: 3200,
      score: 82.5,
      isCurrent: false
    },
    {
      id: "3",
      name: `${carrier.name.split(' ')[0]} Hungary`,
      market: "Hungary",
      volume: 2800,
      score: 79.3,
      isCurrent: false
    }
  ];

  const kpiCharts = [
    { title: "Volume", data: generateKPIHistory(carrier.volume, 500), dataKey: "value", color: "#3b82f6" },
    { title: "Feedback Rate (%)", data: generateKPIHistory(carrier.feedbackRate, 3), dataKey: "value", color: "#10b981" },
    { title: "Service Provider Reliability (%)", data: generateKPIHistory(carrier.serviceProviderReliability, 2), dataKey: "value", color: "#8b5cf6" },
    { title: "Missed Loadings", data: generateKPIHistory(carrier.missedLoadings, 5), dataKey: "value", color: "#ef4444" },
    { title: "Non-conformities Y1", data: generateKPIHistory(carrier.nonConformitiesY1, 3), dataKey: "value", color: "#f59e0b" },
    { title: "Non-conformities Y7", data: generateKPIHistory(carrier.nonConformitiesY7, 5), dataKey: "value", color: "#f97316" },
    { title: "Service Teams", data: generateKPIHistory(carrier.serviceTeams, 2), dataKey: "value", color: "#06b6d4" },
    { title: "ODs", data: generateKPIHistory(carrier.ods, 5), dataKey: "value", color: "#14b8a6" },
    { title: "Export %", data: generateKPIHistory(carrier.exportPercentage, 8), dataKey: "value", color: "#6366f1" },
    { title: "Thermo %", data: generateKPIHistory(carrier.thermoPercentage, 5), dataKey: "value", color: "#8b5cf6" },
    { title: "ADR %", data: generateKPIHistory(carrier.adrPercentage, 3), dataKey: "value", color: "#ec4899" },
    { title: "Multi-modal %", data: generateKPIHistory(carrier.multiModalPercentage, 7), dataKey: "value", color: "#14b8a6" },
    { title: "ETA Completeness (%)", data: generateKPIHistory(carrier.etaCompleteness, 4), dataKey: "value", color: "#22c55e" }
  ];

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "A": return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
      case "B": return "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20";
      case "C": return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20";
      case "D": return "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const combinedOrgStats = {
    totalVolume: organizationEntities.reduce((sum, entity) => sum + entity.volume, 0),
    avgScore: (organizationEntities.reduce((sum, entity) => sum + entity.score, 0) / organizationEntities.length).toFixed(1),
    entityCount: organizationEntities.length
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between gap-4">
            <div>
              <DialogTitle className="text-2xl">{carrier.name}</DialogTitle>
              <div className="flex items-center gap-3 mt-2">
                <Badge variant="outline" className={`${getTierColor(carrier.tier)} font-semibold`}>
                  Tier {carrier.tier}
                </Badge>
                <span className="text-sm text-muted-foreground">{carrier.logisticsType} • {carrier.marketLocation}</span>
                <span className="text-sm font-mono font-semibold">Score: {carrier.overallScore}%</span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="onepager" className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="onepager" data-testid="tab-onepager">
              <BarChart3 className="h-4 w-4 mr-2" />
              OnePager
            </TabsTrigger>
            <TabsTrigger value="contacts" data-testid="tab-contacts">
              <Users className="h-4 w-4 mr-2" />
              Contacts
            </TabsTrigger>
            <TabsTrigger value="logs" data-testid="tab-logs">
              <History className="h-4 w-4 mr-2" />
              Logs
            </TabsTrigger>
            <TabsTrigger value="organization" data-testid="tab-organization">
              <Building2 className="h-4 w-4 mr-2" />
              Organization
            </TabsTrigger>
            <TabsTrigger value="info" data-testid="tab-info">
              <Info className="h-4 w-4 mr-2" />
              Info
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-auto mt-4">
            <TabsContent value="onepager" className="mt-0 space-y-4">
              {kpiCharts.map((chart, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" style={{ color: chart.color }} />
                      {chart.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={chart.data}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis 
                          dataKey="month" 
                          className="text-xs"
                          tick={{ fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <YAxis 
                          className="text-xs"
                          tick={{ fill: 'hsl(var(--muted-foreground))' }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '6px'
                          }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey={chart.dataKey} 
                          stroke={chart.color}
                          strokeWidth={2}
                          dot={{ fill: chart.color, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="contacts" className="mt-0 space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">{contacts.length} contacts</p>
                <Button size="sm" data-testid="button-add-contact">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Contact
                </Button>
              </div>
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead className="w-[80px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contacts.map((contact) => (
                        <TableRow key={contact.id} data-testid={`row-contact-${contact.id}`}>
                          <TableCell className="font-medium">{contact.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {contact.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{contact.role}</TableCell>
                          <TableCell>
                            <a href={`mailto:${contact.email}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {contact.email}
                            </a>
                          </TableCell>
                          <TableCell>
                            <a href={`tel:${contact.phone}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {contact.phone}
                            </a>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">{contact.lastUpdated}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-8 w-8" data-testid={`button-edit-contact-${contact.id}`}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8" data-testid={`button-delete-contact-${contact.id}`}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="logs" className="mt-0 space-y-4">
              <p className="text-sm text-muted-foreground">{logs.length} recent actions</p>
              <div className="space-y-3">
                {logs.map((log) => (
                  <Card key={log.id} className="hover-elevate" data-testid={`card-log-${log.id}`}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant={log.type === "Meeting" ? "default" : "outline"} className="text-xs">
                              {log.type === "Meeting" ? <Calendar className="h-3 w-3 mr-1" /> : <Mail className="h-3 w-3 mr-1" />}
                              {log.type}
                            </Badge>
                            <span className="text-sm font-medium">{log.action}</span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{log.date} at {log.time}</span>
                            <span>by {log.user}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="organization" className="mt-0 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Organization Overview</CardTitle>
                  <CardDescription>
                    Combined statistics for {carrier.name.split(' ')[0]} group
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Entities</p>
                      <p className="text-2xl font-bold font-mono">{combinedOrgStats.entityCount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Combined Volume</p>
                      <p className="text-2xl font-bold font-mono">{combinedOrgStats.totalVolume.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Score</p>
                      <p className="text-2xl font-bold font-mono">{combinedOrgStats.avgScore}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h3 className="text-sm font-semibold mb-3">Local Entities</h3>
                <div className="space-y-2">
                  {organizationEntities.map((entity) => (
                    <Card 
                      key={entity.id} 
                      className={`hover-elevate cursor-pointer ${entity.isCurrent ? 'border-primary' : ''}`}
                      data-testid={`card-entity-${entity.id}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold">{entity.name}</span>
                              {entity.isCurrent && (
                                <Badge variant="outline" className="text-xs">Current</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{entity.market}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Volume: {entity.volume.toLocaleString()}</p>
                            <p className="text-sm font-mono font-semibold">Score: {entity.score}%</p>
                          </div>
                          {!entity.isCurrent && (
                            <Button size="sm" variant="ghost">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="info" className="mt-0 space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Company Information</CardTitle>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setEditingInfo(!editingInfo)}
                      data-testid="button-edit-info"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      {editingInfo ? "Save" : "Edit"}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {editingInfo ? (
                    <Textarea
                      value={companyInfo}
                      onChange={(e) => setCompanyInfo(e.target.value)}
                      rows={8}
                      className="resize-none"
                      data-testid="textarea-company-info"
                    />
                  ) : (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {companyInfo}
                    </p>
                  )}

                  <div className="pt-4 border-t space-y-3">
                    <h4 className="text-sm font-semibold">Key Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-muted-foreground">Logistics Type</Label>
                        <p className="text-sm font-medium">{carrier.logisticsType}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Market</Label>
                        <p className="text-sm font-medium">{carrier.marketLocation}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Feed Frequency</Label>
                        <p className="text-sm font-medium">{carrier.feedFrequency}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Spot Freight</Label>
                        <p className="text-sm font-medium">{carrier.spotFreightCarrier}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
