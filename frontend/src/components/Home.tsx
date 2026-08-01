import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import PropertyCard from './PropertyCard';
import PropertyDetailModal from './PropertyDetailModal';
import MapView from './MapView';
import { Property } from '../data/mockProperties';
import { useLanguage } from '../context/LanguageContext';
import { useProperties } from '../hooks/useProperties';
import {
  Search,
  SlidersHorizontal,
  Grid,
  List,
  Map,
  X,
  PlusCircle,
  RotateCcw,
  Tag,
  MapPin,
  Building2,
  Car,
  Smartphone,
  Sofa,
  PackageCheck,
  CheckCircle2
} from 'lucide-react';

export default function Home() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const {
    properties,
    filteredProperties,
    isLoading,
    filters: {
      activeType,
      setActiveType,
      mainCategory,
      setMainCategory,
      selectedCategory,
      setSelectedCategory,
      selectedSubCity,
      setSelectedSubCity,
      selectedFurnishing,
      setSelectedFurnishing,
      selectedBedrooms,
      setSelectedBedrooms,
      minPrice,
      setMinPrice,
      maxPrice,
      setMaxPrice,
      searchQuery,
      setSearchQuery,
      clearAllFilters,
    },
  } = useProperties();

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('zd_recent_searches') || '["Bole", "Vitz", "Condominium", "Megenagna"]');
    } catch {
      return ["Bole", "Vitz", "Condominium", "Megenagna"];
    }
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showFiltersDrawer, setShowFiltersDrawer] = useState<boolean>(false);

  // Sub-categories mapped to main category
  const subCategoryOptions: Record<string, string[]> = {
    Property: ['Condominium', 'Apartment', 'Villa / House', 'Studio', 'Commercial space'],
    Land: ['Land / Plot'],
    Vehicles: ['Car / Taxi', 'Bajaj / Motorcycle', 'Truck / Bus'],
    Electronics: ['Phone / Tablet', 'Laptop / Computer', 'TV / Audio', 'Home Appliance'],
    Furniture: ['Sofa / Seating', 'Bed / Bedroom', 'Office Furniture'],
    'Used Goods': ['Clothing / Fashion', 'General Item']
  };

  // Save recent search
  const handleSaveSearch = (query: string) => {
    if (!query.trim()) return;
    const cleaned = query.trim();
    const updated = [cleaned, ...recentSearches.filter((s) => s.toLowerCase() !== cleaned.toLowerCase())].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('zd_recent_searches', JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-5 pb-28">
      {/* Banner / Header Bar */}
      <div className="p-4 bg-gradient-to-r from-blue-900 via-blue-950 to-zinc-900 text-white rounded-2xl shadow-sm border border-blue-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-800 text-blue-100 uppercase tracking-widest border border-blue-700">
              0% Sales Commission
            </span>
            <span className="text-xs text-blue-200 font-medium hidden sm:inline">Verified Ethiopian Direct Owners Marketplace</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-white">
            Properties, Vehicles, Electronics & Goods Direct in Addis
          </h2>
        </div>

        <Link
          to="/post-ad"
          className="text-xs text-white font-semibold bg-emerald-700 hover:bg-emerald-800 px-3.5 py-2 rounded-xl border border-emerald-600 shrink-0 flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
        >
          <PlusCircle className="w-4 h-4 text-emerald-200" />
          <span>Post an Ad Free</span>
        </Link>
      </div>

      {/* Search & Control Toolbar */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          {/* Main Search Input */}
          <div className="relative flex-1 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-2xs focus-within:border-blue-700 dark:focus-within:border-blue-500 transition-colors">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveSearch(searchQuery);
              }}
              className="w-full pl-10 pr-8 py-3 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filters Toggle Button */}
          <button
            onClick={() => setShowFiltersDrawer(true)}
            className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 rounded-xl transition-colors shrink-0 flex items-center gap-1.5 text-xs font-medium shadow-2xs"
          >
            <SlidersHorizontal className="w-4 h-4 text-blue-800 dark:text-blue-400" />
            <span className="hidden sm:inline">{t('filter')}</span>
          </button>

          {/* View Mode Switcher */}
          <div className="flex items-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-1 gap-1 shrink-0 shadow-2xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-blue-800 dark:bg-blue-600 text-white' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-blue-800 dark:bg-blue-600 text-white' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'map' ? 'bg-blue-800 dark:bg-blue-600 text-white' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
              title="Map View"
            >
              <Map className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recent Searches Quick Chips */}
        {recentSearches.length > 0 && !searchQuery && (
          <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] text-zinc-500 dark:text-zinc-400 pb-1 scrollbar-hide">
            <span className="shrink-0 font-medium text-zinc-400 dark:text-zinc-500">Recent:</span>
            {recentSearches.map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSearchQuery(s);
                  handleSaveSearch(s);
                }}
                className="px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium shrink-0 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Listing Type Pills Row */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {[
            { id: 'all', label: t('allProperties') },
            { id: 'sale', label: t('forSale') },
            { id: 'rent', label: t('forRent') },
            { id: 'looking', label: t('lookingFor') + ' (ፈላጊ)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveType(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeType === tab.id
                  ? 'bg-blue-800 dark:bg-blue-600 text-white shadow-xs font-semibold'
                  : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Category Chips (Ethiopia Marketplace Scope) */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide border-t border-zinc-100 dark:border-zinc-800 pt-2">
          {[
            { id: 'all', label: 'All Categories', icon: Tag },
            { id: 'Property', label: 'Real Estate', icon: Building2 },
            { id: 'Land', label: 'Land & Plots', icon: MapPin },
            { id: 'Vehicles', label: 'Vehicles', icon: Car },
            { id: 'Electronics', label: 'Electronics', icon: Smartphone },
            { id: 'Furniture', label: 'Furniture', icon: Sofa },
            { id: 'Used Goods', label: 'Used Goods', icon: PackageCheck },
          ].map((cat) => {
            const IconComp = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setMainCategory(cat.id);
                  setSelectedCategory('all');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  mainCategory === cat.id
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-xs font-semibold'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                <IconComp className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sub-category Quick Chips (Dynamic based on selected mainCategory) */}
        {mainCategory !== 'all' && subCategoryOptions[mainCategory] && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide bg-zinc-50 dark:bg-zinc-900/60 p-2 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 shrink-0 px-1">Type:</span>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-blue-800 dark:bg-blue-600 text-white font-semibold'
                  : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700'
              }`}
            >
              All Types
            </button>
            {subCategoryOptions[mainCategory].map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedCategory(sub)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 transition-colors ${
                  selectedCategory === sub
                    ? 'bg-blue-800 dark:bg-blue-600 text-white font-semibold'
                    : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Content Area based on View Mode */}
      {viewMode === 'map' ? (
        <MapView
          properties={filteredProperties}
          onSelectProperty={(p) => setSelectedProperty(p)}
        />
      ) : (
        <div>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-xl h-64 border border-zinc-200 animate-pulse p-4 space-y-3">
                  <div className="bg-zinc-200 h-36 rounded-lg w-full" />
                  <div className="bg-zinc-200 h-4 rounded w-3/4" />
                  <div className="bg-zinc-200 h-3 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredProperties.length > 0 ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
                  : 'space-y-3'
              }
            >
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSelect={(p) => setSelectedProperty(p)}
                />
              ))}
            </div>
          ) : (
            /* Friendly Empty State with Post Ad CTA */
            <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 p-8 space-y-4 max-w-md mx-auto shadow-2xs">
              <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 flex items-center justify-center mx-auto border border-zinc-200 dark:border-zinc-700">
                <Search className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">No listings found</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  We couldn't find any listings matching your search or filters. Try adjusting your query or be the first to post in this category!
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <button
                  onClick={clearAllFilters}
                  className="w-full sm:w-auto px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-zinc-200 dark:border-zinc-700"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('clearFilters')}</span>
                </button>
                <Link
                  to="/post-ad"
                  className="w-full sm:w-auto px-4 py-2.5 bg-blue-800 dark:bg-blue-600 hover:bg-blue-900 dark:hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-2xs"
                >
                  <PlusCircle className="w-4 h-4 text-emerald-300" />
                  <span>Post an Ad (0% Comm.)</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Property Detail Modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}

      {/* Filters Drawer */}
      {showFiltersDrawer && (
        <div className="fixed inset-0 z-50 bg-zinc-950/50 backdrop-blur-xs flex justify-end">
          <div className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 w-full max-w-md h-full p-6 space-y-6 overflow-y-auto border-l border-zinc-200 dark:border-zinc-800 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">{t('filter')} Listings</h3>
              <button
                onClick={() => setShowFiltersDrawer(false)}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Price Range Filter */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                Price Range (ETB)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min ETB"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-blue-800 dark:focus:border-blue-500"
                />
                <span className="text-zinc-400 font-bold text-xs">-</span>
                <input
                  type="number"
                  placeholder="Max ETB"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-blue-800 dark:focus:border-blue-500"
                />
              </div>
            </div>

            {/* Real Estate Specific Filters */}
            {(!mainCategory || mainCategory === 'all' || mainCategory === 'Property') && (
              <>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                    Bedrooms
                  </label>
                  <div className="flex gap-2">
                    {['all', '1', '2', '3', '4+'].map((beds) => (
                      <button
                        key={beds}
                        onClick={() => setSelectedBedrooms(beds)}
                        className={`flex-1 p-2 rounded-xl border text-xs font-medium text-center transition-colors ${
                          selectedBedrooms === beds
                            ? 'border-blue-800 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 font-bold'
                            : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                        }`}
                      >
                        {beds === 'all' ? 'Any' : beds}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                    Furnishing
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['all', 'Furnished', 'Unfurnished', 'Semi-Furnished'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setSelectedFurnishing(f)}
                        className={`p-2 rounded-xl border text-[11px] font-medium text-center transition-colors ${
                          selectedFurnishing === f
                            ? 'border-blue-800 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 font-bold'
                            : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                        }`}
                      >
                        {f === 'all' ? 'Any' : f}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Sub-city Filter */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                Sub-City / Location
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {[
                  'all',
                  'Bole',
                  'Megenagna',
                  'CMC',
                  'Ayat',
                  'Kazanchis',
                  'Piassa',
                  'Gotera',
                  'Sarbet',
                  'Summit',
                  'Gerji',
                  'Mexico',
                  '4 Kilo',
                  'Lideta',
                  'Yeka',
                  'Nifas Silk'
                ].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setSelectedSubCity(sub)}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-left transition-colors ${
                      selectedSubCity === sub
                        ? 'border-blue-800 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 font-bold'
                        : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {sub === 'all' ? 'All Areas' : sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex gap-3">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-2.5 border border-zinc-300 dark:border-zinc-700 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800"
              >
                Reset
              </button>
              <button
                onClick={() => setShowFiltersDrawer(false)}
                className="flex-1 py-2.5 bg-blue-800 dark:bg-blue-600 text-white rounded-xl text-xs font-medium hover:bg-blue-900 dark:hover:bg-blue-700 shadow-2xs"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
