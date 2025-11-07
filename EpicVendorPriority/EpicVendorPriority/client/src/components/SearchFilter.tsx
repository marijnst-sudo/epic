import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

interface SearchFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  tierFilter: string;
  onTierFilterChange: (value: string) => void;
  marketFilter: string;
  onMarketFilterChange: (value: string) => void;
}

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  tierFilter,
  onTierFilterChange,
  marketFilter,
  onMarketFilterChange
}: SearchFilterProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search carriers..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>
      <Select value={tierFilter} onValueChange={onTierFilterChange}>
        <SelectTrigger className="w-full sm:w-[160px]" data-testid="select-tier-filter">
          <SelectValue placeholder="All Tiers" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Tiers</SelectItem>
          <SelectItem value="A">Tier A</SelectItem>
          <SelectItem value="B">Tier B</SelectItem>
          <SelectItem value="C">Tier C</SelectItem>
          <SelectItem value="D">Tier D</SelectItem>
        </SelectContent>
      </Select>
      <Select value={marketFilter} onValueChange={onMarketFilterChange}>
        <SelectTrigger className="w-full sm:w-[160px]" data-testid="select-market-filter">
          <SelectValue placeholder="All Markets" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Markets</SelectItem>
          <SelectItem value="UK">UK</SelectItem>
          <SelectItem value="Germany">Germany</SelectItem>
          <SelectItem value="France">France</SelectItem>
          <SelectItem value="Spain">Spain</SelectItem>
          <SelectItem value="Italy">Italy</SelectItem>
          <SelectItem value="Netherlands">Netherlands</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
