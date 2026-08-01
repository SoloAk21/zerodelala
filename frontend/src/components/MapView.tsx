import React, { useEffect, useRef, useState } from 'react';
import { Property, mockProperties } from '../data/mockProperties';
import { useLanguage } from '../context/LanguageContext';
import L from 'leaflet';
import { MapPin, Navigation, Search, Layers, ChevronRight, Bed, Bath } from 'lucide-react';

interface MapViewProps {
  properties?: Property[];
  onSelectProperty?: (property: Property) => void;
}

export default function MapView({
  properties = mockProperties,
  onSelectProperty,
}: MapViewProps) {
  const { language, t } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  const [selectedSubCity, setSelectedSubCity] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const subCities = ['all', 'Bole', 'Megenagna', 'CMC', 'Ayat', 'Kazanchis', 'Sarbet', 'Gotera'];

  const filteredProperties = properties.filter((p) => {
    const matchesSubCity = selectedSubCity === 'all' || p.sub_city === selectedSubCity;
    const matchesQuery =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubCity && matchesQuery;
  });

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Leaflet map if not exists
    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
      }).setView([9.0100, 38.7750], 12); // Default Addis Ababa center

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Custom Icon Generator for Blue Price Pins
    filteredProperties.forEach((p) => {
      const formattedPrice = (p.price / 1000).toFixed(0) + 'k';

      const customHtml = `
        <div class="custom-map-pin group cursor-pointer">
          <div class="bg-blue-800 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md border border-white/80 flex items-center gap-1 group-hover:scale-110 group-hover:bg-blue-900 transition-all">
            <span>${formattedPrice} ETB</span>
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: customHtml,
        className: 'custom-leaflet-div-icon',
        iconSize: [60, 24],
        iconAnchor: [30, 12],
      });

      const marker = L.marker([p.lat || 9.01, p.lng || 38.77], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        setSelectedProperty(p);
        map.panTo([p.lat || 9.01, p.lng || 38.77]);
      });

      markersRef.current.push(marker);
    });

    return () => {
      // Cleanup on unmount handled gracefully
    };
  }, [filteredProperties]);

  const handleRecenter = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          mapInstanceRef.current?.flyTo([pos.coords.latitude, pos.coords.longitude], 14);
        },
        () => {
          mapInstanceRef.current?.flyTo([9.0100, 38.7750], 12);
        }
      );
    } else {
      mapInstanceRef.current?.flyTo([9.0100, 38.7750], 12);
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-8.5rem)] bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
      {/* Floating Search & Filter Header Overlay */}
      <div className="absolute top-3 left-3 right-3 z-20 max-w-lg mx-auto space-y-2">
        {/* Search Input Bar */}
        <div className="relative bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md rounded-2xl border border-zinc-200/90 dark:border-zinc-800 shadow-md p-1.5 flex items-center gap-2">
          <Search className="w-4 h-4 text-zinc-400 ml-3 shrink-0" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs text-zinc-800 dark:text-zinc-100 bg-transparent focus:outline-none placeholder:text-zinc-400 py-1.5"
          />
          <button
            onClick={handleRecenter}
            className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors shrink-0"
            title="My Location"
          >
            <Navigation className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-city Filter Chips */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {subCities.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubCity(sub)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap shadow-xs transition-colors ${
                selectedSubCity === sub
                  ? 'bg-blue-800 dark:bg-blue-600 text-white shadow-blue-900/20'
                  : 'bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {sub === 'all' ? t('allProperties') : sub}
            </button>
          ))}
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Selected Property Popup Banner at bottom */}
      {selectedProperty && (
        <div className="absolute bottom-4 left-3 right-3 z-30 max-w-md mx-auto bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 shadow-xl animate-slideUp flex gap-3 items-center">
          <img
            src={selectedProperty.photos[0]}
            alt={selectedProperty.title}
            className="w-20 h-20 rounded-xl object-cover shrink-0 bg-zinc-100 dark:bg-zinc-800"
          />

          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                {selectedProperty.listing_type === 'sale' ? t('forSale') : selectedProperty.listing_type === 'rent' ? t('forRent') : t('lookingFor')}
              </span>
              <span className="text-xs font-bold text-blue-900 dark:text-blue-400">
                {Number(selectedProperty.price).toLocaleString()} ETB
              </span>
            </div>

            <h4 className="text-xs font-medium text-zinc-900 dark:text-zinc-100 line-clamp-1">
              {selectedProperty.title}
            </h4>

            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-zinc-400" />
              <span>{selectedProperty.location}</span>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-zinc-600 dark:text-zinc-300 pt-0.5">
              <span>{selectedProperty.bedrooms} Bed</span>
              <span>•</span>
              <span>{selectedProperty.bathrooms} Bath</span>
              <span>•</span>
              <span className="text-blue-800 dark:text-blue-400 font-medium">0% Comm.</span>
            </div>
          </div>

          <button
            onClick={() => onSelectProperty?.(selectedProperty)}
            className="p-2.5 rounded-xl bg-blue-800 dark:bg-blue-600 text-white hover:bg-blue-900 dark:hover:bg-blue-700 shrink-0 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
