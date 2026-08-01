import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockProperties, Property } from '../data/mockProperties';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { useLanguage } from '../context/LanguageContext';
import PropertyCard from './PropertyCard';
import PropertyDetailModal from './PropertyDetailModal';
import { Bookmark, Trash2, PlusCircle, Search } from 'lucide-react';

export default function SavedPropertiesView() {
  const { savedIds, toggleSave } = useSavedProperties();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const savedListings = mockProperties.filter((p) => savedIds.includes(String(p.id)));

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 pb-28">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{t('savedItems')}</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {savedListings.length} items saved for quick reference
          </p>
        </div>

        {savedListings.length > 0 && (
          <button
            onClick={() => savedIds.forEach((id) => toggleSave(id))}
            className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 hover:text-rose-700 font-medium px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {savedListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {savedListings.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelect={(p) => setSelectedProperty(p)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 p-8 space-y-4 max-w-lg mx-auto shadow-2xs">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 flex items-center justify-center mx-auto border border-blue-100 dark:border-blue-800">
            <Bookmark className="w-7 h-7 text-blue-700 dark:text-blue-400" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">No saved items yet</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Tap the bookmark icon on any property, vehicle, or item card in the marketplace to save it for quick access later.
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <Link
              to="/"
              className="w-full sm:w-auto px-4 py-2.5 bg-blue-800 dark:bg-blue-600 hover:bg-blue-900 dark:hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-2xs"
            >
              <Search className="w-4 h-4" />
              <span>Browse Marketplace</span>
            </Link>
            <Link
              to="/post-ad"
              className="w-full sm:w-auto px-4 py-2.5 bg-zinc-900 dark:bg-zinc-800 hover:bg-black text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-2xs border border-zinc-800 dark:border-zinc-700"
            >
              <PlusCircle className="w-4 h-4 text-emerald-400" />
              <span>Post an Ad (0% Comm.)</span>
            </Link>
          </div>
        </div>
      )}

      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}
