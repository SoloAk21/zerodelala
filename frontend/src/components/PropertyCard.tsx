import React from 'react';
import { Property } from '../data/mockProperties';
import { useLanguage } from '../context/LanguageContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { Bed, Bath, Maximize2, MapPin, Bookmark, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';

interface PropertyCardProps {
  key?: React.Key;
  property: Property;
  onSelect?: (property: Property) => void;
}

export default function PropertyCard({ property, onSelect }: PropertyCardProps) {
  const { language, t } = useLanguage();
  const { isSaved, toggleSave } = useSavedProperties();

  const saved = isSaved(property.id);

  const mainPhoto =
    property.photos && property.photos.length > 0
      ? property.photos[0]
      : 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80';

  const formattedPrice = Number(property.price).toLocaleString();
  const locationText = language === 'am' && property.location_am ? property.location_am : property.location;
  const titleText = language === 'am' && property.title_am ? property.title_am : property.title;

  return (
    <div
      onClick={() => onSelect?.(property)}
      className="group bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:border-blue-600/50 transition-all cursor-pointer flex flex-col justify-between shadow-2xs"
    >
      <div>
        {/* Photo Container */}
        <div className="relative aspect-[16/10] bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          <img
            src={mainPhoto}
            alt={titleText}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
            loading="lazy"
          />

          {/* Listing Type Tag & Featured Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
            {property.is_featured && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gradient-to-r from-amber-500 to-amber-600 text-white flex items-center gap-1 shadow-2xs">
                <Sparkles className="w-3 h-3 fill-white" />
                Featured
              </span>
            )}

            <span
              className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded shadow-2xs backdrop-blur-xs ${
                property.listing_type === 'sale'
                  ? 'bg-blue-900/90 text-blue-100'
                  : property.listing_type === 'rent'
                  ? 'bg-zinc-900/90 text-zinc-100'
                  : 'bg-amber-900/90 text-amber-100'
              }`}
            >
              {property.listing_type === 'sale'
                ? t('forSale')
                : property.listing_type === 'rent'
                ? t('forRent')
                : t('lookingFor')}
            </span>

            {/* Zero Commission Pill */}
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/95 dark:bg-zinc-900/95 text-blue-900 dark:text-blue-300 backdrop-blur-xs border border-zinc-200 dark:border-zinc-700">
              0% Comm.
            </span>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleSave(property.id);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
              saved
                ? 'bg-blue-800 text-white'
                : 'bg-zinc-900/40 text-white hover:bg-zinc-900/60'
            }`}
            title={saved ? t('savedProperty') : t('saveProperty')}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>

          {/* Watermark badge preview */}
          <div className="absolute bottom-2 right-2 bg-zinc-950/70 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] text-zinc-200 font-mono tracking-tight">
            Zero Delala • ዜሮ ደላላ
          </div>
        </div>

        {/* Content Details */}
        <div className="p-3.5 space-y-2">
          {/* Price & Specs */}
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-lg font-bold text-blue-900 dark:text-blue-400 tracking-tight flex items-center gap-1.5">
                <span>{formattedPrice} <span className="text-xs font-normal text-zinc-600 dark:text-zinc-400">ETB</span></span>
                {property.listing_type === 'rent' && <span className="text-xs text-zinc-500 dark:text-zinc-400 font-normal"> / mo</span>}
              </div>
              {property.area_sqm > 0 && (
                <div className="text-[10px] text-blue-800 dark:text-blue-300 font-medium">
                  {Math.round(property.price / property.area_sqm).toLocaleString()} ETB/m²
                </div>
              )}
            </div>

            {property.is_verified_owner && (
              <span className="flex items-center gap-1 text-[11px] text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800 font-medium">
                <CheckCircle2 className="w-3 h-3 text-blue-700 dark:text-blue-400" />
                <span>Verified</span>
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 line-clamp-1 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors">
            {titleText}
          </h3>

          {/* Sub-city & Location */}
          <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span>{locationText}</span>
          </div>
        </div>
      </div>

      {/* Footer Specs Row */}
      <div className="px-3.5 py-2.5 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
        <div className="flex items-center gap-2 overflow-hidden">
          {/* Real Estate Specs */}
          {(!property.main_category || property.main_category === 'Property') && (
            <>
              {(property.bedrooms !== undefined) && (
                <span className="flex items-center gap-1">
                  <Bed className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{property.bedrooms} Bed</span>
                </span>
              )}
              {(property.bathrooms !== undefined) && (
                <span className="flex items-center gap-1">
                  <Bath className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{property.bathrooms} Bath</span>
                </span>
              )}
              {Boolean(property.area_sqm) && (
                <span className="flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{property.area_sqm} m²</span>
                </span>
              )}
            </>
          )}

          {/* Land Specs */}
          {property.main_category === 'Land' && (
            <>
              {Boolean(property.area_sqm) && (
                <span className="flex items-center gap-1 font-medium text-zinc-800 dark:text-zinc-200">
                  <Maximize2 className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{property.area_sqm} m² Plot</span>
                </span>
              )}
              {property.carte_status && (
                <span className="text-[10px] bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800 font-bold truncate">
                  {property.carte_status}
                </span>
              )}
            </>
          )}

          {/* Vehicles Specs */}
          {property.main_category === 'Vehicles' && (
            <div className="flex items-center gap-2 truncate">
              {property.vehicle_details && (
                <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate">
                  {property.vehicle_details}
                </span>
              )}
              {property.condition && (
                <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 font-semibold shrink-0">
                  {property.condition}
                </span>
              )}
            </div>
          )}

          {/* Electronics / Furniture / Goods Specs */}
          {['Electronics', 'Furniture', 'Used Goods'].includes(property.main_category || '') && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">{property.property_type}</span>
              {property.condition && (
                <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 font-semibold">
                  {property.condition}
                </span>
              )}
            </div>
          )}
        </div>

        <span className="text-[11px] text-zinc-400 dark:text-zinc-500 shrink-0">
          {property.created_at ? new Date(property.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Recent'}
        </span>
      </div>
    </div>
  );
}
