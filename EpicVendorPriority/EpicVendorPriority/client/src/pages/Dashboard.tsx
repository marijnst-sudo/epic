import { useState, useMemo } from "react";
import KPICard from "@/components/KPICard";
import CarrierTable, { CarrierData } from "@/components/CarrierTable";
import AddCarrierDialog from "@/components/AddCarrierDialog";
import CarrierDetailDialog from "@/components/CarrierDetailDialog";
import SearchFilter from "@/components/SearchFilter";
import ThemeToggle from "@/components/ThemeToggle";
import ActionCard from "@/components/ActionCard";
import PriorityCarriersList from "@/components/PriorityCarriersList";
import Escalation from "./Escalation";
import Admin from "./Admin";
import { TrendingUp, Users, Award, AlertCircle, UserPlus, AlertTriangle, Settings, Send, Package } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
// Generating representative sample from 200 carriers portfolio
// Distribution: A=10 (5%), B=20 (10%), C=40 (20%), D=130 (65%)
const generateMockCarriers = (): CarrierData[] => {
  const carriers: CarrierData[] = [];
  const markets = ["UK", "Germany", "France", "Spain", "Italy", "Netherlands"];
  const types = ["Express", "Standard", "Metro", "Regional"];
  const frequencies = ["Real-time", "Daily", "Weekly", "Monthly"];
  const spotOptions = ["Yes", "No", "Occasional"];
  
  // Tier A carriers (top 5%, scores 95-100)
  const tierANames = ["Express Logistics Ltd", "Channel Express UK", "Prime Transport DE", "Swift Premium FR", "Elite Carriers ES", "Premium Freight IT", "Top Express NL", "Royal Logistics UK", "Superior Transport DE", "Ace Carriers FR"];
  tierANames.forEach((name, i) => {
    carriers.push({
      id: `a-${i + 1}`,
      name,
      logisticsType: types[i % 4],
      marketLocation: markets[i % markets.length],
      feedFrequency: frequencies[0],
      volume: 8000 + Math.floor(Math.random() * 4000),
      feedbackRate: 95 + Math.random() * 5,
      serviceProviderReliability: 96 + Math.random() * 4,
      missedLoadings: Math.floor(Math.random() * 3),
      spotFreightCarrier: spotOptions[Math.floor(Math.random() * 2)],
      nonConformitiesY1: Math.floor(Math.random() * 2),
      nonConformitiesY7: Math.floor(Math.random() * 5),
      serviceTeams: 8 + Math.floor(Math.random() * 7),
      ods: 25 + Math.floor(Math.random() * 20),
      exportPercentage: 70 + Math.random() * 30,
      thermoPercentage: 15 + Math.random() * 20,
      adrPercentage: 5 + Math.random() * 15,
      multiModalPercentage: 20 + Math.random() * 30,
      etaCompleteness: 95 + Math.random() * 5,
      overallScore: 95 + Math.random() * 5,
      compliance: "Compliant",
      tier: "A"
    });
  });
  
  // Tier B carriers (next 10%, scores 85-94)
  for (let i = 0; i < 20; i++) {
    carriers.push({
      id: `b-${i + 1}`,
      name: `Carrier B${i + 1} ${markets[i % markets.length]}`,
      logisticsType: types[i % 4],
      marketLocation: markets[i % markets.length],
      feedFrequency: frequencies[Math.min(1, i % 3)],
      volume: 4000 + Math.floor(Math.random() * 4000),
      feedbackRate: 85 + Math.random() * 10,
      serviceProviderReliability: 86 + Math.random() * 9,
      missedLoadings: Math.floor(Math.random() * 8),
      spotFreightCarrier: spotOptions[Math.floor(Math.random() * 3)],
      nonConformitiesY1: Math.floor(Math.random() * 5),
      nonConformitiesY7: Math.floor(Math.random() * 12),
      serviceTeams: 5 + Math.floor(Math.random() * 6),
      ods: 15 + Math.floor(Math.random() * 15),
      exportPercentage: 50 + Math.random() * 40,
      thermoPercentage: 10 + Math.random() * 20,
      adrPercentage: 3 + Math.random() * 12,
      multiModalPercentage: 15 + Math.random() * 25,
      etaCompleteness: 85 + Math.random() * 10,
      overallScore: 85 + Math.random() * 9,
      compliance: "Compliant",
      tier: "B"
    });
  }
  
  // Tier C carriers (next 20%, scores 70-84)
  for (let i = 0; i < 40; i++) {
    carriers.push({
      id: `c-${i + 1}`,
      name: `Carrier C${i + 1} ${markets[i % markets.length]}`,
      logisticsType: types[i % 4],
      marketLocation: markets[i % markets.length],
      feedFrequency: frequencies[Math.min(2, i % 4)],
      volume: 1500 + Math.floor(Math.random() * 3000),
      feedbackRate: 70 + Math.random() * 15,
      serviceProviderReliability: 72 + Math.random() * 13,
      missedLoadings: Math.floor(Math.random() * 15),
      spotFreightCarrier: spotOptions[Math.floor(Math.random() * 3)],
      nonConformitiesY1: Math.floor(Math.random() * 10),
      nonConformitiesY7: Math.floor(Math.random() * 20),
      serviceTeams: 3 + Math.floor(Math.random() * 5),
      ods: 8 + Math.floor(Math.random() * 12),
      exportPercentage: 30 + Math.random() * 50,
      thermoPercentage: 5 + Math.random() * 20,
      adrPercentage: 2 + Math.random() * 10,
      multiModalPercentage: 10 + Math.random() * 20,
      etaCompleteness: 70 + Math.random() * 15,
      overallScore: 70 + Math.random() * 14,
      compliance: i % 3 === 0 ? "At Risk" : "Compliant",
      tier: "C"
    });
  }
  
  // Tier D carriers (remaining 65%, scores 50-69)
  for (let i = 0; i < 130; i++) {
    carriers.push({
      id: `d-${i + 1}`,
      name: `Carrier D${i + 1} ${markets[i % markets.length]}`,
      logisticsType: types[i % 4],
      marketLocation: markets[i % markets.length],
      feedFrequency: frequencies[Math.min(3, i % 4)],
      volume: 200 + Math.floor(Math.random() * 1500),
      feedbackRate: 50 + Math.random() * 20,
      serviceProviderReliability: 52 + Math.random() * 18,
      missedLoadings: Math.floor(Math.random() * 25),
      spotFreightCarrier: spotOptions[Math.floor(Math.random() * 3)],
      nonConformitiesY1: Math.floor(Math.random() * 15),
      nonConformitiesY7: Math.floor(Math.random() * 30),
      serviceTeams: 1 + Math.floor(Math.random() * 4),
      ods: 3 + Math.floor(Math.random() * 10),
      exportPercentage: 10 + Math.random() * 60,
      thermoPercentage: 0 + Math.random() * 15,
      adrPercentage: 0 + Math.random() * 8,
      multiModalPercentage: 5 + Math.random() * 15,
      etaCompleteness: 50 + Math.random() * 20,
      overallScore: 50 + Math.random() * 19,
      compliance: i % 5 === 0 ? "Non-Compliant" : i % 3 === 0 ? "At Risk" : "Compliant",
      tier: "D"
    });
  }
  
  return carriers.map(c => ({
    ...c,
    feedbackRate: parseFloat(c.feedbackRate.toFixed(1)),
    serviceProviderReliability: parseFloat(c.serviceProviderReliability.toFixed(1)),
    exportPercentage: parseFloat(c.exportPercentage.toFixed(1)),
    thermoPercentage: parseFloat(c.thermoPercentage.toFixed(1)),
    adrPercentage: parseFloat(c.adrPercentage.toFixed(1)),
    multiModalPercentage: parseFloat(c.multiModalPercentage.toFixed(1)),
    etaCompleteness: parseFloat(c.etaCompleteness.toFixed(1)),
    overallScore: parseFloat(c.overallScore.toFixed(1))
  }));
};

const mockCarriers = generateMockCarriers();

// todo: remove mock functionality
const priorityCarriers = [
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

export default function Dashboard() {
  const { toast } = useToast();
  const [carriers, setCarriers] = useState<CarrierData[]>(mockCarriers);
  const [searchTerm, setSearchTerm] = useState("");
  const [tierFilter, setTierFilter] = useState("all");
  const [marketFilter, setMarketFilter] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedCarrier, setSelectedCarrier] = useState<CarrierData | null>(null);
  const [showCarrierDetail, setShowCarrierDetail] = useState(false);

  const filteredCarriers = useMemo(() => {
    return carriers.filter(carrier => {
      const matchesSearch = carrier.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTier = tierFilter === "all" || carrier.tier === tierFilter;
      const matchesMarket = marketFilter === "all" || carrier.marketLocation === marketFilter;
      return matchesSearch && matchesTier && matchesMarket;
    });
  }, [carriers, searchTerm, tierFilter, marketFilter]);

  const kpis = useMemo(() => {
    const totalVolume = carriers.reduce((sum, c) => sum + c.volume, 0);
    const avgScore = carriers.reduce((sum, c) => sum + c.overallScore, 0) / carriers.length;
    const avgFeedbackRate = carriers.reduce((sum, c) => sum + c.feedbackRate, 0) / carriers.length;
    const tierACount = carriers.filter(c => c.tier === "A").length;
    const atRiskCount = carriers.filter(c => c.compliance === "At Risk" || c.compliance === "Non-Compliant").length;
    
    return {
      totalCarriers: carriers.length,
      totalVolume,
      avgScore: avgScore.toFixed(1),
      avgFeedbackRate: avgFeedbackRate.toFixed(1),
      tierACount,
      atRiskCount
    };
  }, [carriers]);

  const handleAddCarrier = (carrierData: any) => {
    console.log("Adding new carrier:", carrierData);
    toast({
      title: "Carrier Added",
      description: `${carrierData.name} has been added to the system.`,
    });
    setShowAddDialog(false);
  };

  const handleViewCarrier = (carrier: CarrierData) => {
    setSelectedCarrier(carrier);
    setShowCarrierDetail(true);
  };

  const handleEditCarrier = (carrier: CarrierData) => {
    console.log("Editing carrier:", carrier);
    toast({
      title: "Edit Carrier",
      description: `Editing ${carrier.name}`,
    });
  };

  const handleDeleteCarrier = (id: string) => {
    const carrier = carriers.find(c => c.id === id);
    console.log("Deleting carrier:", id);
    setCarriers(carriers.filter(c => c.id !== id));
    toast({
      title: "Carrier Deleted",
      description: `${carrier?.name} has been removed from the system.`,
      variant: "destructive"
    });
  };

  const handleSendAction = (carrier: CarrierData, action: string) => {
    console.log(`Sending ${action} to ${carrier.name}`);
    const actionMessages = {
      meeting: `Monthly meeting invite sent to ${carrier.name}`,
      quarterly: `Quarterly email sent to ${carrier.name}`,
      personal: `Personal KPI email sent to ${carrier.name}`,
      newsletter: `Newsletter sent to ${carrier.name}`
    };
    toast({
      title: "Action Sent",
      description: actionMessages[action as keyof typeof actionMessages] || `Action sent to ${carrier.name}`,
    });
  };

  const handleSendNewsletterToAll = () => {
    console.log("Sending newsletter to all carriers");
    toast({
      title: "Newsletter Sent",
      description: `Newsletter with KPIs sent to all ${carriers.length} carriers.`,
    });
  };

  const tierActions = [
    { tier: "A", count: carriers.filter(c => c.tier === "A").length, action: "Monthly Meeting Invite", description: "Send invites for monthly performance reviews" },
    { tier: "B", count: carriers.filter(c => c.tier === "B").length, action: "Quarterly Email", description: "Send quarterly performance updates" },
    { tier: "C", count: carriers.filter(c => c.tier === "C").length, action: "Personal KPI Email", description: "Send personalized KPI reports" },
    { tier: "D", count: carriers.filter(c => c.tier === "D").length, action: "Newsletter", description: "Send standard newsletter with KPIs" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight" data-testid="text-app-title">
                EPIC - Homepage
              </h1>
              <p className="text-sm text-muted-foreground">
                EMEA Packed Interaction with Carriers
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="management" data-testid="tab-management">Carrier Management</TabsTrigger>
            <TabsTrigger value="escalation" data-testid="tab-escalation">Escalation</TabsTrigger>
            <TabsTrigger value="admin" data-testid="tab-admin">Admin</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <KPICard
                title="Total Carriers"
                value={kpis.totalCarriers}
                subtitle="In EMEA portfolio"
                icon={Users}
                trend={{ value: 8, isPositive: true }}
              />
              <KPICard
                title="Total Volume"
                value={kpis.totalVolume.toLocaleString()}
                subtitle="Shipments handled"
                icon={Package}
                trend={{ value: 12.5, isPositive: true }}
              />
              <KPICard
                title="Avg Feedback Rate"
                value={`${kpis.avgFeedbackRate}%`}
                subtitle="Across all carriers"
                icon={TrendingUp}
                trend={{ value: 4.3, isPositive: true }}
              />
              <KPICard
                title="At Risk"
                value={kpis.atRiskCount}
                subtitle="Require attention"
                icon={AlertCircle}
                trend={{ value: -3, isPositive: false }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PriorityCarriersList carriers={priorityCarriers} />
              
              <div className="space-y-6">
                <ActionCard
                  title="Vendor Management"
                  description="Manage carrier onboarding"
                  icon={UserPlus}
                  buttonText="Onboard new carrier"
                  onAction={() => setShowAddDialog(true)}
                />
                <ActionCard
                  title="Escalation"
                  description="Handle carrier issues"
                  icon={AlertTriangle}
                  buttonText="Start new escalation"
                  onAction={() => console.log("Start escalation")}
                />
                <ActionCard
                  title="Admin"
                  description="System configuration"
                  icon={Settings}
                  buttonText="Update information"
                  onAction={() => console.log("Update info")}
                />
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Tier-Based Actions</CardTitle>
                <CardDescription>Send communications based on carrier tier</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {tierActions.map(({ tier, count, action, description }) => (
                  <div key={tier} className="flex items-center justify-between p-3 rounded-md border border-border hover-elevate">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">Tier {tier}</span>
                        <span className="text-sm text-muted-foreground">({count} carriers)</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{description}</p>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => toast({
                        title: `${action} Sent`,
                        description: `${action} sent to ${count} Tier ${tier} carriers.`,
                      })}
                      data-testid={`button-tier-${tier}-action`}
                    >
                      Send
                    </Button>
                  </div>
                ))}
                <div className="pt-3 border-t border-border">
                  <Button 
                    className="w-full" 
                    onClick={handleSendNewsletterToAll}
                    data-testid="button-send-newsletter-all"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Newsletter to All Carriers
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="management" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-semibold">Carrier Management</h2>
                <p className="text-sm text-muted-foreground">
                  {filteredCarriers.length} carrier{filteredCarriers.length !== 1 ? 's' : ''} found
                </p>
              </div>
              <AddCarrierDialog onAdd={handleAddCarrier} />
            </div>
            <SearchFilter
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              tierFilter={tierFilter}
              onTierFilterChange={setTierFilter}
              marketFilter={marketFilter}
              onMarketFilterChange={setMarketFilter}
            />
            <CarrierTable
              carriers={filteredCarriers}
              onView={handleViewCarrier}
              onEdit={handleEditCarrier}
              onDelete={handleDeleteCarrier}
              onSendAction={handleSendAction}
            />
          </TabsContent>

          <TabsContent value="escalation">
            <Escalation />
          </TabsContent>

          <TabsContent value="admin">
            <Admin />
          </TabsContent>
        </Tabs>

        {showAddDialog && (
          <div className="hidden">
            <AddCarrierDialog onAdd={handleAddCarrier} />
          </div>
        )}

        <CarrierDetailDialog
          carrier={selectedCarrier}
          open={showCarrierDetail}
          onOpenChange={setShowCarrierDetail}
        />
      </main>
    </div>
  );
}
