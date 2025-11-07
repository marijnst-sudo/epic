import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, MoreVertical, Pencil, Trash2, Mail, Calendar, Send } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export interface CarrierData {
  id: string;
  name: string;
  logisticsType: string;
  marketLocation: string;
  feedFrequency: string;
  
  // KPIs
  volume: number;
  feedbackRate: number;
  serviceProviderReliability: number;
  missedLoadings: number;
  spotFreightCarrier: string;
  nonConformitiesY1: number;
  nonConformitiesY7: number;
  serviceTeams: number;
  ods: number;
  exportPercentage: number;
  thermoPercentage: number;
  adrPercentage: number;
  multiModalPercentage: number;
  etaCompleteness: number;
  
  overallScore: number;
  compliance: string;
  tier: string;
}

interface CarrierTableProps {
  carriers: CarrierData[];
  onView?: (carrier: CarrierData) => void;
  onEdit?: (carrier: CarrierData) => void;
  onDelete?: (id: string) => void;
  onSendAction?: (carrier: CarrierData, action: string) => void;
}

type SortField = keyof CarrierData;
type SortDirection = "asc" | "desc";

export default function CarrierTable({ carriers, onView, onEdit, onDelete, onSendAction }: CarrierTableProps) {
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedCarriers = [...carriers].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    const modifier = sortDirection === "asc" ? 1 : -1;
    
    if (typeof aVal === "string" && typeof bVal === "string") {
      return aVal.localeCompare(bVal) * modifier;
    }
    return ((aVal as number) - (bVal as number)) * modifier;
  });

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "A": return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
      case "B": return "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20";
      case "C": return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20";
      case "D": return "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getComplianceColor = (compliance: string) => {
    switch (compliance) {
      case "Compliant": return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
      case "At Risk": return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20";
      case "Non-Compliant": return "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getTierAction = (tier: string) => {
    switch (tier) {
      case "A": return { label: "Send Meeting Invite", icon: Calendar, action: "meeting" };
      case "B": return { label: "Send Quarterly Email", icon: Mail, action: "quarterly" };
      case "C": return { label: "Send Personal KPI Email", icon: Mail, action: "personal" };
      case "D": return { label: "Send Newsletter", icon: Send, action: "newsletter" };
      default: return { label: "Send Email", icon: Mail, action: "email" };
    }
  };

  const SortButton = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 px-2 font-semibold text-xs uppercase tracking-wider hover-elevate"
      onClick={() => handleSort(field)}
      data-testid={`button-sort-${field}`}
    >
      {children}
      <ArrowUpDown className="ml-2 h-3 w-3" />
    </Button>
  );

  return (
    <div className="rounded-md border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-[200px]">
                <SortButton field="name">Carrier Name</SortButton>
              </TableHead>
              <TableHead className="w-[100px]">
                <SortButton field="tier">Tier</SortButton>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortButton field="overallScore">Score</SortButton>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortButton field="volume">Volume</SortButton>
              </TableHead>
              <TableHead className="w-[110px] text-right">
                <SortButton field="feedbackRate">Feedback</SortButton>
              </TableHead>
              <TableHead className="w-[110px] text-right">
                <SortButton field="serviceProviderReliability">Reliability</SortButton>
              </TableHead>
              <TableHead className="w-[120px] text-right">
                <SortButton field="missedLoadings">Missed Loads</SortButton>
              </TableHead>
              <TableHead className="w-[120px]">
                <SortButton field="spotFreightCarrier">Spot Freight</SortButton>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortButton field="nonConformitiesY1">NC Y1</SortButton>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortButton field="nonConformitiesY7">NC Y7</SortButton>
              </TableHead>
              <TableHead className="w-[110px] text-right">
                <SortButton field="serviceTeams">Teams</SortButton>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortButton field="ods">ODs</SortButton>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortButton field="exportPercentage">Export%</SortButton>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortButton field="thermoPercentage">Thermo%</SortButton>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortButton field="adrPercentage">ADR%</SortButton>
              </TableHead>
              <TableHead className="w-[120px] text-right">
                <SortButton field="multiModalPercentage">Multi-M%</SortButton>
              </TableHead>
              <TableHead className="w-[120px] text-right">
                <SortButton field="etaCompleteness">ETA Comp.</SortButton>
              </TableHead>
              <TableHead className="w-[120px]">
                <SortButton field="compliance">Compliance</SortButton>
              </TableHead>
              <TableHead className="w-[60px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCarriers.map((carrier, index) => {
              const tierAction = getTierAction(carrier.tier);
              const ActionIcon = tierAction.icon;
              
              return (
                <TableRow 
                  key={carrier.id} 
                  className={`cursor-pointer ${index % 2 === 0 ? "bg-background" : "bg-muted/20"} hover-elevate`}
                  onClick={() => onView?.(carrier)}
                  data-testid={`row-carrier-${carrier.id}`}
                >
                  <TableCell className="font-medium" data-testid={`text-carrier-name-${carrier.id}`}>
                    {carrier.name}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-xs font-semibold ${getTierColor(carrier.tier)}`} data-testid={`badge-tier-${carrier.id}`}>
                      Tier {carrier.tier}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono font-medium" data-testid={`text-score-${carrier.id}`}>
                    {carrier.overallScore}%
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.volume.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.feedbackRate}%
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.serviceProviderReliability}%
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.missedLoadings}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {carrier.spotFreightCarrier}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.nonConformitiesY1}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.nonConformitiesY7}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.serviceTeams}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.ods}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.exportPercentage}%
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.thermoPercentage}%
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.adrPercentage}%
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.multiModalPercentage}%
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {carrier.etaCompleteness}%
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-xs ${getComplianceColor(carrier.compliance)}`}>
                      {carrier.compliance}
                    </Badge>
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`button-menu-${carrier.id}`}>
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onSendAction?.(carrier, tierAction.action); }} data-testid={`button-action-${carrier.id}`}>
                          <ActionIcon className="mr-2 h-4 w-4" />
                          {tierAction.label}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit?.(carrier); }} data-testid={`button-edit-${carrier.id}`}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={(e) => { e.stopPropagation(); onDelete?.(carrier.id); }} 
                          className="text-destructive"
                          data-testid={`button-delete-${carrier.id}`}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
