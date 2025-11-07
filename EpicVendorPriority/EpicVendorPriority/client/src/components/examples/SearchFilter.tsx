import { useState } from 'react';
import SearchFilter from '../SearchFilter';

export default function SearchFilterExample() {
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [marketFilter, setMarketFilter] = useState('all');

  return (
    <div className="p-6">
      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        tierFilter={tierFilter}
        onTierFilterChange={setTierFilter}
        marketFilter={marketFilter}
        onMarketFilterChange={setMarketFilter}
      />
    </div>
  );
}
