import { useState, useEffect } from 'react';
import { Property, mockProperties } from '../data/mockProperties';
import { API_URL } from '../config';

export interface UsePropertiesFilterState {
  activeType: string;
  setActiveType: (type: string) => void;
  mainCategory: string;
  setMainCategory: (category: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedSubCity: string;
  setSelectedSubCity: (subCity: string) => void;
  selectedFurnishing: string;
  setSelectedFurnishing: (furnishing: string) => void;
  selectedBedrooms: string;
  setSelectedBedrooms: (bedrooms: string) => void;
  minPrice: string;
  setMinPrice: (price: string) => void;
  maxPrice: string;
  setMaxPrice: (price: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  clearAllFilters: () => void;
}

export function useProperties() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [activeType, setActiveType] = useState<string>('all');
  const [mainCategory, setMainCategory] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubCity, setSelectedSubCity] = useState<string>('all');
  const [selectedFurnishing, setSelectedFurnishing] = useState<string>('all');
  const [selectedBedrooms, setSelectedBedrooms] = useState<string>('all');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const fetchProperties = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (activeType !== 'all') params.append('type', activeType);
        if (searchQuery) params.append('search', searchQuery);

        const response = await fetch(`${API_URL}/properties?${params.toString()}`);
        const data = await response.json();

        if (data && data.status === 'success' && Array.isArray(data.data) && data.data.length > 0) {
          setProperties(data.data);
        } else {
          setProperties(mockProperties);
        }
      } catch (error) {
        console.log('Using local dataset fallback:', error);
        setProperties(mockProperties);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(fetchProperties, 300);
    return () => clearTimeout(timer);
  }, [activeType, searchQuery]);

  const filteredProperties = properties.filter((p) => {
    const matchesType = activeType === 'all' || p.listing_type === activeType;
    const matchesMainCategory =
      mainCategory === 'all' ||
      p.main_category === mainCategory ||
      (mainCategory === 'Property' && (!p.main_category || p.main_category === 'Property'));
    const matchesCategory = selectedCategory === 'all' || p.property_type === selectedCategory;
    const matchesSubCity = selectedSubCity === 'all' || p.sub_city === selectedSubCity;
    const matchesFurnishing = selectedFurnishing === 'all' || p.furnishing === selectedFurnishing;
    const matchesBedrooms =
      selectedBedrooms === 'all' ||
      (selectedBedrooms === '4+' ? (p.bedrooms || 0) >= 4 : p.bedrooms === Number(selectedBedrooms));

    const pPrice = Number(p.price) || 0;
    const matchesMinPrice = !minPrice || pPrice >= Number(minPrice);
    const matchesMaxPrice = !maxPrice || pPrice <= Number(maxPrice);

    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.title_am && p.title_am.toLowerCase().includes(q)) ||
      p.location.toLowerCase().includes(q) ||
      (p.location_am && p.location_am.toLowerCase().includes(q)) ||
      p.sub_city.toLowerCase().includes(q) ||
      p.property_type.toLowerCase().includes(q) ||
      (p.description && p.description.toLowerCase().includes(q)) ||
      (p.description_am && p.description_am.toLowerCase().includes(q));

    return (
      matchesType &&
      matchesMainCategory &&
      matchesCategory &&
      matchesSubCity &&
      matchesFurnishing &&
      matchesBedrooms &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesQuery
    );
  });

  const clearAllFilters = () => {
    setActiveType('all');
    setMainCategory('all');
    setSelectedCategory('all');
    setSelectedSubCity('all');
    setSelectedFurnishing('all');
    setSelectedBedrooms('all');
    setMinPrice('');
    setMaxPrice('');
    setSearchQuery('');
  };

  return {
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
  };
}
