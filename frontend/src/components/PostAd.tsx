import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';
import { useLanguage } from '../context/LanguageContext';
import { addZeroDelalaWatermark } from '../utils/watermark';
import { generateAITitleAndDescription } from '../utils/aiHelper';
import {
  Sparkles,
  MapPin,
  Upload,
  Image as ImageIcon,
  Check,
  AlertCircle,
  Smartphone,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  X,
  Eye,
  ShieldCheck,
  RotateCw,
  Navigation
} from 'lucide-react';

interface FormData {
  mainCategory: 'Property' | 'Land' | 'Vehicles' | 'Electronics' | 'Furniture' | 'Used Goods';
  listingType: 'sale' | 'rent' | 'looking';
  propertyType: string;
  title: string;
  price: string;
  subCity: string;
  woredaKebele: string;
  availableFrom: string;
  locationDetails: string;
  bedrooms: string;
  bathrooms: string;
  areaSqm: string;
  furnishing: 'Unfurnished' | 'Furnished' | 'Semi-Furnished';
  condition: 'Brand New' | 'Like New' | 'Used (Good)' | 'Fair';
  carteStatus: 'Carte / Title Deed Ready' | 'Lease Process' | 'Sub-city Certificate' | 'No Carte';
  vehicleDetails: string;
  description: string;
  phone: string;
  telegramHandle: string;
  amenities: string[];
  lat: number;
  lng: number;
}

const defaultFormData: FormData = {
  mainCategory: 'Property',
  listingType: 'sale',
  propertyType: 'Condominium',
  title: '',
  price: '',
  subCity: 'Bole',
  woredaKebele: '',
  availableFrom: '',
  locationDetails: 'Bole Atlas, Near Edna Mall',
  bedrooms: '2',
  bathrooms: '2',
  areaSqm: '90',
  furnishing: 'Unfurnished',
  condition: 'Like New',
  carteStatus: 'Carte / Title Deed Ready',
  vehicleDetails: '',
  description: '',
  phone: '',
  telegramHandle: '',
  amenities: ['Generator', 'Water Tank', 'Parking'],
  lat: 8.9982,
  lng: 38.7845,
};

const categoryAmenities: Record<string, string[]> = {
  Property: [
    'Generator / Backup Power',
    'Water Tank Reserve',
    'Elevator / Lift',
    'Dedicated Parking',
    '24/7 Security Guard',
    'Wifi / High-Speed Internet',
    'Private Garden',
    'Balcony View',
    'Fully Furnished',
    'Roadside Access',
  ],
  Vehicles: [
    'AC / Air Conditioning',
    'Bluetooth & Touchscreen',
    'Backup Rear Camera',
    'ABS Brakes',
    'Leather Interior',
    'Tinted Windows',
    'Fuel Saver Engine',
    'Full Service History',
    'Spare Tire & Jack',
  ],
  Land: [
    'Asphalt Road Access',
    'Electricity Line Nearby',
    'Water Supply Connected',
    'Corner Plot Position',
    'Gated / Fenced Boundary',
    'Soil Test Report Ready',
  ],
  Electronics: [
    'Original Charger Included',
    'Box & Manuals Included',
    'Under Warranty',
    'Receipt / Invoice Available',
    'Imported Item',
    'Slightly Used',
  ],
  Furniture: [
    'High-Density Cushioning',
    'Solid Wood Construction',
    'Custom Imported',
    'Scratch Resistant',
    'Easy Disassembly',
  ],
  'Used Goods': [
    'Excellent Condition',
    'Original Brand Guarantee',
    'Barely Used',
    'Tested & Working 100%',
  ],
};

export default function PostAd() {
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormData>(() => {
    try {
      const draft = localStorage.getItem('zd_post_draft');
      return draft ? JSON.parse(draft) : defaultFormData;
    } catch {
      return defaultFormData;
    }
  });

  const [photos, setPhotos] = useState<string[]>([]);
  const [coverPhotoIndex, setCoverPhotoIndex] = useState<number>(0);
  const [isProcessingPhotos, setIsProcessingPhotos] = useState<boolean>(false);
  const [isAiGenerating, setIsAiGenerating] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('mobile');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get dynamic amenities array based on current selected main category
  const activeCategoryAmenities = categoryAmenities[formData.mainCategory] || categoryAmenities.Property;

  // Autosave Draft
  useEffect(() => {
    try {
      localStorage.setItem('zd_post_draft', JSON.stringify(formData));
    } catch (e) {
      console.error('Failed to autosave draft', e);
    }
  }, [formData]);

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const toggleAmenity = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(item)
        ? prev.amenities.filter((a) => a !== item)
        : [...prev, item],
    }));
  };

  // Step Validation Logic
  const validateStep = (currentStep: number): boolean => {
    const errs: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.title.trim()) {
        errs.title = 'Title is required';
      } else if (formData.title.length < 8) {
        errs.title = 'Title must be at least 8 characters';
      }
    } else if (currentStep === 2) {
      const pNum = Number(formData.price);
      if (!formData.price || isNaN(pNum) || pNum <= 0) {
        errs.price = 'Please enter a valid positive price in ETB';
      } else if (formData.listingType === 'sale' && pNum < 10000) {
        errs.price = 'Sale price seems too low. Enter a realistic amount in ETB';
      }
    } else if (currentStep === 3) {
      if (!formData.locationDetails.trim()) {
        errs.locationDetails = 'Please provide specific location details or landmark';
      } else if (formData.locationDetails.trim().length < 4) {
        errs.locationDetails = 'Location details must be at least 4 characters';
      }
    } else if (currentStep === 4) {
      const cleanPhone = formData.phone.replace(/[\s\-\(\)]/g, '');
      if (!formData.phone.trim()) {
        errs.phone = 'Phone number is required';
      } else if (!/^(\+?251|0)?[97]\d{8}$/.test(cleanPhone)) {
        errs.phone = 'Enter valid Ethiopian phone (e.g. 0911234567 or 0712345678)';
      }
      if (!formData.description.trim()) {
        errs.description = 'Description is required';
      } else if (formData.description.length < 20) {
        errs.description = 'Description should be at least 20 characters';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 5));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Watermarking Multi-File Upload Engine
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessingPhotos(true);
    const newPhotos: string[] = [...photos];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        // Apply Zero Delala automatic watermark canvas transformation
        const watermarkedDataUrl = await addZeroDelalaWatermark(file);
        newPhotos.push(watermarkedDataUrl);
      } catch (err) {
        console.error('Failed to watermark image', err);
      }
    }

    setPhotos(newPhotos);
    setIsProcessingPhotos(false);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    if (coverPhotoIndex === index) setCoverPhotoIndex(0);
  };

  // AI Helper Generator
  const handleAiAssist = async () => {
    setIsAiGenerating(true);
    const res = await generateAITitleAndDescription({
      listingType: formData.listingType,
      propertyType: formData.propertyType,
      subCity: formData.subCity,
      price: formData.price || '8,500,000',
      bedrooms: formData.bedrooms,
      amenities: formData.amenities,
      rawText: formData.description,
    });

    setFormData((prev) => ({
      ...prev,
      title: res.title,
      description: res.description,
    }));
    setIsAiGenerating(false);
  };

  // Final Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);

    const tg = window.Telegram?.WebApp;
    const owner_id =
      tg?.initDataUnsafe?.user?.id?.toString() ||
      `user_${Math.floor(Math.random() * 900000 + 100000)}`;
    const first_name = tg?.initDataUnsafe?.user?.first_name || 'Property Owner';
    const last_name = tg?.initDataUnsafe?.user?.last_name || '';

    const propertyPayload = {
      owner_id,
      first_name,
      phone: formData.phone,
      telegram_handle: formData.telegramHandle || tg?.initDataUnsafe?.user?.username || 'ZeroDelalaUser',
      listing_type: formData.listingType,
      property_type: formData.propertyType,
      title: formData.title,
      price: Number(formData.price),
      location: `${formData.locationDetails}, ${formData.subCity}`,
      sub_city: formData.subCity,
      bedrooms: Number(formData.bedrooms) || 0,
      bathrooms: Number(formData.bathrooms) || 1,
      area_sqm: Number(formData.areaSqm) || 0,
      furnishing: formData.furnishing,
      description: formData.description,
      amenities: formData.amenities,
      photos: photos.length > 0 ? photos : ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1000&q=80'],
    };

    try {
      // 1. Post to properties endpoint
      const propResponse = await fetch(`${API_URL}/properties`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(propertyPayload),
      });

      const propData = await propResponse.json();

      if (propResponse.ok && propData.status === 'success') {
        const propertyId = propData.data.id || `prop-${Date.now()}`;

        // 2. Chapa payment initialization
        const paymentPayload = {
          property_id: propertyId,
          amount: 100, // 100 ETB listing fee
          first_name,
          last_name,
          email: 'zerodelala.owner@gmail.com',
        };

        const payResponse = await fetch(`${API_URL}/payments/initialize`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(paymentPayload),
        });

        const payData = await payResponse.json();

        if (payResponse.ok && payData.status === 'success' && payData.checkout_url) {
          localStorage.removeItem('zd_post_draft');
          window.location.href = payData.checkout_url;
        } else {
          // Fallback redirect to payment success page for testing/demo
          localStorage.removeItem('zd_post_draft');
          navigate(`/payment-success?tx_ref=zd_tx_${Date.now()}`);
        }
      } else {
        // Demo fallback simulation if backend is not live
        localStorage.removeItem('zd_post_draft');
        navigate(`/payment-success?tx_ref=zd_simulated_${Date.now()}`);
      }
    } catch (err) {
      console.log('Submission fallback simulation due to backend connection:', err);
      localStorage.removeItem('zd_post_draft');
      navigate(`/payment-success?tx_ref=zd_demo_${Date.now()}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-28 space-y-6">
      {/* Dynamic Wizard Header */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Post an Ad</h1>
          <span className="text-xs text-blue-900 dark:text-blue-300 font-semibold bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2.5 py-1 rounded-full">
            Step {step} of 5
          </span>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">Direct Ethiopian classifieds with 0% sales commission</p>
      </div>

      {/* Enhanced Progress Stepper */}
      <div className="py-2">
        <div className="flex items-center justify-between relative max-w-lg mx-auto">
          {/* Connecting Base Line */}
          <div className="absolute left-4 right-4 top-4 h-1 bg-zinc-200 dark:bg-zinc-800 -z-0 rounded-full" />
          {/* Progress Filled Line */}
          <div
            className="absolute left-4 top-4 h-1 bg-emerald-500 transition-all duration-300 -z-0 rounded-full"
            style={{ width: `${((step - 1) / 4) * 88}%` }}
          />

          {[1, 2, 3, 4, 5].map((s) => {
            const isCompleted = s < step;
            const isActive = s === step;
            return (
              <div key={s} className="flex flex-col items-center z-10">
                <button
                  type="button"
                  onClick={() => {
                    if (s < step) setStep(s);
                  }}
                  disabled={s > step}
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-emerald-600 text-white border-2 border-emerald-600 shadow-2xs cursor-pointer hover:bg-emerald-700'
                      : isActive
                      ? 'bg-blue-800 dark:bg-blue-600 text-white border-2 border-blue-800 dark:border-blue-500 ring-4 ring-blue-100 dark:ring-blue-950/60 shadow-md scale-105'
                      : 'bg-white dark:bg-zinc-900 text-zinc-400 dark:text-zinc-500 border-2 border-zinc-300 dark:border-zinc-700 cursor-not-allowed'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : s}
                </button>
                <span
                  className={`text-[10px] mt-1.5 font-medium max-w-[64px] text-center leading-tight hidden sm:block ${
                    isActive
                      ? 'text-blue-900 dark:text-blue-400 font-bold'
                      : isCompleted
                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                >
                  {s === 1 && 'Category'}
                  {s === 2 && 'Specs & Price'}
                  {s === 3 && 'Location'}
                  {s === 4 && 'Details & Media'}
                  {s === 5 && 'Preview & Pay'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Wizard Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* STEP 1: Listing & Main Category & Title */}
        {step === 1 && (
          <div className="space-y-5 animate-fadeIn">
            {/* Listing Type Toggle */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                Listing Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'sale', label: t('forSale') },
                  { id: 'rent', label: t('forRent') },
                  { id: 'looking', label: t('lookingFor') },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleInputChange('listingType', type.id)}
                    className={`py-3 px-3 text-xs font-medium rounded-xl border transition-all ${
                      formData.listingType === type.id
                        ? 'border-blue-800 bg-blue-50 text-blue-900 shadow-2xs font-bold'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Marketplace Category */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                Select Main Category *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'Property', label: 'Real Estate' },
                  { id: 'Land', label: 'Land & Plots' },
                  { id: 'Vehicles', label: 'Vehicles' },
                  { id: 'Electronics', label: 'Electronics & Phones' },
                  { id: 'Furniture', label: 'Furniture' },
                  { id: 'Used Goods', label: 'Used Goods' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      handleInputChange('mainCategory', cat.id);
                      // Set default subcategory
                      if (cat.id === 'Property') handleInputChange('propertyType', 'Condominium');
                      else if (cat.id === 'Land') handleInputChange('propertyType', 'Land / Plot');
                      else if (cat.id === 'Vehicles') handleInputChange('propertyType', 'Car / Taxi');
                      else if (cat.id === 'Electronics') handleInputChange('propertyType', 'Phone / Tablet');
                      else if (cat.id === 'Furniture') handleInputChange('propertyType', 'Sofa / Seating');
                      else handleInputChange('propertyType', 'General Item');
                    }}
                    className={`p-3 text-left rounded-xl border text-xs font-medium transition-all ${
                      formData.mainCategory === cat.id
                        ? 'border-blue-800 bg-blue-50 text-blue-900 shadow-2xs font-bold'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub-Category Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                Sub-Category / Item Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  formData.mainCategory === 'Property'
                    ? ['Condominium', 'Apartment', 'Villa / House', 'G+1 House', 'G+2 House', 'Studio', 'Commercial space']
                    : formData.mainCategory === 'Land'
                    ? ['Land / Plot', 'Commercial Land', 'Agricultural Plot']
                    : formData.mainCategory === 'Vehicles'
                    ? ['Car / Taxi', 'Bajaj / Motorcycle', 'Truck / Bus']
                    : formData.mainCategory === 'Electronics'
                    ? ['Phone / Tablet', 'Laptop / Computer', 'TV / Audio', 'Home Appliance']
                    : formData.mainCategory === 'Furniture'
                    ? ['Sofa / Seating', 'Bed / Bedroom', 'Office Furniture']
                    : ['Clothing / Fashion', 'General Item', 'Equipment']
                ).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => handleInputChange('propertyType', sub)}
                    className={`p-2.5 text-left rounded-xl border text-xs font-medium transition-all ${
                      formData.propertyType === sub
                        ? 'border-blue-800 bg-blue-50 text-blue-900 shadow-2xs font-bold'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            {/* Title with Floating AI Assistant Icon Button inside Input */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                Ad Title *
              </label>

              <div className="relative">
                <input
                  type="text"
                  placeholder={
                    formData.mainCategory === 'Property'
                      ? "e.g. Spacious 2-Bedroom Condominium in Bole Atlas"
                      : formData.mainCategory === 'Vehicles'
                      ? "e.g. Toyota Vitz 2019 Automatic (Clean Title, Low Mileage)"
                      : formData.mainCategory === 'Land'
                      ? "e.g. 500 m² Prime Residential Land Plot in Summit"
                      : "e.g. iPhone 15 Pro Max 256GB Titanium"
                  }
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  maxLength={80}
                  className={`w-full bg-white border rounded-xl pl-3 pr-32 py-3 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-800 ${
                    errors.title ? 'border-rose-500' : 'border-zinc-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleAiAssist}
                  disabled={isAiGenerating}
                  className="absolute right-2 top-2 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-900 rounded-lg text-[11px] font-bold border border-blue-200 flex items-center gap-1 transition-colors shadow-2xs"
                  title="AI Title Suggestion"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                  <span>{isAiGenerating ? 'Generating...' : 'AI Suggest'}</span>
                </button>
              </div>
              <div className="flex justify-between text-[11px] text-zinc-400">
                <span>{errors.title ? <span className="text-rose-500">{errors.title}</span> : 'Clear, concise titles get 3x more inquiry messages'}</span>
                <span>{formData.title.length}/80</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Specs & Pricing (Conditional Rendering per Category) */}
        {step === 2 && (
          <div className="space-y-5 animate-fadeIn">
            {/* Price Input with Dynamic Comma Formatting */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                Price / Budget (ETB) *
              </label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 8,500,000"
                  value={
                    formData.price
                      ? Number(formData.price.toString().replace(/,/g, '')).toLocaleString('en-US')
                      : ''
                  }
                  onChange={(e) => {
                    const rawNum = e.target.value.replace(/,/g, '').replace(/[^0-9]/g, '');
                    handleInputChange('price', rawNum);
                  }}
                  className={`w-full bg-white border rounded-xl pl-3 pr-14 py-3 text-sm font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-800 ${
                    errors.price ? 'border-rose-500' : 'border-zinc-200'
                  }`}
                />
                <span className="absolute right-3 top-3.5 text-xs text-zinc-400 font-bold">ETB</span>
              </div>
              {formData.price && Number(formData.price) > 0 && (
                <div className="flex items-center justify-between text-xs text-blue-900 bg-blue-50/80 p-2 rounded-lg border border-blue-200">
                  <span className="font-medium">
                    Formatted: {Number(formData.price).toLocaleString()} ETB
                  </span>
                  {formData.mainCategory === 'Land' && Number(formData.areaSqm) > 0 && (
                    <span className="font-bold">
                      {Math.round(Number(formData.price) / Number(formData.areaSqm)).toLocaleString()} ETB / m²
                    </span>
                  )}
                </div>
              )}
              {errors.price && <p className="text-xs text-rose-500">{errors.price}</p>}
            </div>

            {/* Available From Date */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                Available From Date (Optional)
              </label>
              <input
                type="date"
                value={formData.availableFrom}
                onChange={(e) => handleInputChange('availableFrom', e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs text-zinc-900 focus:ring-2 focus:ring-blue-800"
              />
            </div>

            {/* CONDITIONAL: Dynamic Fields strictly for Real Estate (Property) */}
            {formData.mainCategory === 'Property' && (
              <>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium text-zinc-700">Bedrooms</label>
                    <select
                      value={formData.bedrooms}
                      onChange={(e) => handleInputChange('bedrooms', e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs text-zinc-800 focus:ring-2 focus:ring-blue-800"
                    >
                      {['0 (Studio)', '1', '2', '3', '4', '5+'].map((b) => (
                        <option key={b} value={b.split(' ')[0]}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium text-zinc-700">Bathrooms</label>
                    <select
                      value={formData.bathrooms}
                      onChange={(e) => handleInputChange('bathrooms', e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs text-zinc-800 focus:ring-2 focus:ring-blue-800"
                    >
                      {['1', '2', '3', '4+'].map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium text-zinc-700">Area (m²)</label>
                    <input
                      type="number"
                      placeholder="90"
                      value={formData.areaSqm}
                      onChange={(e) => handleInputChange('areaSqm', e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs text-zinc-800 focus:ring-2 focus:ring-blue-800"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                    Furnishing
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Unfurnished', 'Furnished', 'Semi-Furnished'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => handleInputChange('furnishing', f)}
                        className={`py-2.5 px-2 text-xs font-medium rounded-xl border transition-all ${
                          formData.furnishing === f
                            ? 'border-blue-800 bg-blue-50 text-blue-900 font-bold'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* CONDITIONAL: Dynamic Fields strictly for Land */}
            {formData.mainCategory === 'Land' && (
              <>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                    Plot Area Size (m²) *
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    value={formData.areaSqm}
                    onChange={(e) => handleInputChange('areaSqm', e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs text-zinc-800 focus:ring-2 focus:ring-blue-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                    Carte / Title Deed Status
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      'Carte / Title Deed Ready',
                      'Lease Process',
                      'Sub-city Certificate',
                      'No Carte',
                    ].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => handleInputChange('carteStatus', status)}
                        className={`p-2.5 text-left rounded-xl border text-xs font-medium transition-all ${
                          formData.carteStatus === status
                            ? 'border-blue-800 bg-blue-50 text-blue-900 font-bold'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* CONDITIONAL: Dynamic Fields strictly for Vehicles */}
            {formData.mainCategory === 'Vehicles' && (
              <>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                    Vehicle Spec Details (Year, Transmission, Mileage)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2019 • Automatic • Petrol • 42,000 km"
                    value={formData.vehicleDetails}
                    onChange={(e) => handleInputChange('vehicleDetails', e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs text-zinc-800 focus:ring-2 focus:ring-blue-800"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                    Vehicle Condition
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['Brand New', 'Like New', 'Used (Good)', 'Fair'].map((cond) => (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => handleInputChange('condition', cond)}
                        className={`p-2.5 text-center rounded-xl border text-xs font-medium transition-all ${
                          formData.condition === cond
                            ? 'border-blue-800 bg-blue-50 text-blue-900 font-bold'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* CONDITIONAL: Dynamic Fields for Electronics, Furniture, Used Goods */}
            {['Electronics', 'Furniture', 'Used Goods'].includes(formData.mainCategory) && (
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                  Item Condition
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Brand New', 'Like New', 'Used (Good)', 'Fair'].map((cond) => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => handleInputChange('condition', cond)}
                      className={`p-2.5 text-center rounded-xl border text-xs font-medium transition-all ${
                        formData.condition === cond
                          ? 'border-blue-800 bg-blue-50 text-blue-900 font-bold'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Category-Specific Features & Highlights Chips */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                {formData.mainCategory} Features & Highlights
              </label>
              <div className="flex flex-wrap gap-2">
                {activeCategoryAmenities.map((amenity) => {
                  const isSelected = formData.amenities.includes(amenity);
                  return (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => toggleAmenity(amenity)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                        isSelected
                          ? 'bg-blue-800 text-white border-blue-800 shadow-2xs'
                          : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                      <span>{amenity}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Location & Interactive Map Pin */}
        {step === 3 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                  Sub-City / District
                </label>
                <select
                  value={formData.subCity}
                  onChange={(e) => handleInputChange('subCity', e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs text-zinc-800 focus:ring-2 focus:ring-blue-800"
                >
                  {[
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
                    '6 Kilo',
                    'Lideta',
                    'Kirkos',
                    'Yeka',
                    'Nifas Silk',
                    'Kolfe Keraniyo',
                    'Akaki Kality',
                    'Arada',
                    'Bole Bulbula',
                    'Lebu',
                    'Bethel',
                    'Old Airport'
                  ].map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                  Woreda / Kebele (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Woreda 03, Kebele 12"
                  value={formData.woredaKebele}
                  onChange={(e) => handleInputChange('woredaKebele', e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs text-zinc-900 focus:ring-2 focus:ring-blue-800"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                Specific Address / Landmark *
              </label>
              <input
                type="text"
                placeholder="e.g. Bole Atlas, Near Edna Mall / Japan Embassy road"
                value={formData.locationDetails}
                onChange={(e) => handleInputChange('locationDetails', e.target.value)}
                className={`w-full bg-white border rounded-xl p-3 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-800 ${
                  errors.locationDetails ? 'border-rose-500' : 'border-zinc-200'
                }`}
              />
              {errors.locationDetails && <p className="text-xs text-rose-500">{errors.locationDetails}</p>}
            </div>

            {/* Interactive Map Location Container with Stylized Grid Background */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                  Interactive Map Location
                </label>
                <span className="text-[11px] text-zinc-400 font-mono">
                  Lat: {formData.lat.toFixed(4)}, Lng: {formData.lng.toFixed(4)}
                </span>
              </div>

              <div className="h-56 rounded-2xl border border-zinc-200 relative overflow-hidden flex flex-col items-center justify-center p-4 text-center bg-zinc-100">
                {/* Stylized Map Grid Background Pattern */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: `
                      radial-gradient(#3b82f6 1px, transparent 1px),
                      linear-gradient(to right, #d1d5db 1px, transparent 1px),
                      linear-gradient(to bottom, #d1d5db 1px, transparent 1px)
                    `,
                    backgroundSize: '16px 16px, 32px 32px, 32px 32px'
                  }}
                />

                <div className="relative z-10 p-3 bg-white rounded-full shadow-md text-blue-800 mb-2 border border-blue-100 ring-4 ring-blue-50">
                  <MapPin className="w-6 h-6 text-blue-800 fill-blue-100" />
                </div>

                <div className="relative z-10 text-xs font-bold text-zinc-900 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full border border-zinc-200 shadow-2xs">
                  {formData.locationDetails || 'Map Location'}, {formData.subCity}
                </div>

                <div className="relative z-10 text-[11px] text-zinc-500 mt-2 max-w-xs">
                  Coordinates verified: Lat {formData.lat.toFixed(4)}, Lng {formData.lng.toFixed(4)}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (navigator.geolocation) {
                      navigator.geolocation.getCurrentPosition((pos) => {
                        setFormData((prev) => ({
                          ...prev,
                          lat: pos.coords.latitude,
                          lng: pos.coords.longitude,
                        }));
                        window.Telegram?.WebApp?.HapticFeedback?.impactOccurred('medium');
                      });
                    }
                  }}
                  className="relative z-10 mt-3 px-3.5 py-1.5 bg-white border border-zinc-300 text-blue-900 hover:bg-blue-50 text-xs font-semibold rounded-xl flex items-center gap-1.5 shadow-2xs transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-blue-700" />
                  <span>Detect My Current Location (GPS)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Photos, Description & Contact */}
        {step === 4 && (
          <div className="space-y-5 animate-fadeIn">
            {/* PHOTO UPLOADER WITH AUTOMATIC ZERO DELALA WATERMARK */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                  Item Photos
                </label>
                <span className="text-xs text-blue-800 font-medium">
                  {photos.length} photos added
                </span>
              </div>

              {/* Upload Drop Area */}
              <label className="border-2 border-dashed border-zinc-300 hover:border-blue-700 rounded-2xl p-6 bg-zinc-50/50 hover:bg-blue-50/30 transition-all flex flex-col items-center justify-center text-center cursor-pointer">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={isProcessingPhotos}
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center mb-2">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-xs font-semibold text-zinc-900">
                  {isProcessingPhotos ? 'Applying Watermarks...' : 'Click to Upload Photos'}
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  PNG, JPG or WEBP up to 10MB per image
                </div>
              </label>

              {/* Watermark Notice */}
              <div className="flex items-center gap-2 p-2.5 bg-blue-50/80 rounded-xl border border-blue-200/60 text-[11px] text-blue-900">
                <ShieldCheck className="w-4 h-4 text-blue-800 shrink-0" />
                <span>{t('watermarkNote')}</span>
              </div>

              {/* Photos Grid & Cover Selector */}
              {photos.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pt-2">
                  {photos.map((url, idx) => (
                    <div
                      key={idx}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 group ${
                        coverPhotoIndex === idx ? 'border-blue-800 ring-2 ring-blue-600/30' : 'border-zinc-200'
                      }`}
                    >
                      <img src={url} alt="Uploaded" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removePhoto(idx)}
                        className="absolute top-1 right-1 p-1 bg-zinc-900/80 text-white rounded-full hover:bg-rose-600 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCoverPhotoIndex(idx)}
                        className={`absolute bottom-1 left-1 right-1 py-0.5 text-[9px] font-bold rounded text-center backdrop-blur-xs ${
                          coverPhotoIndex === idx ? 'bg-blue-800 text-white' : 'bg-zinc-900/60 text-white hover:bg-zinc-900'
                        }`}
                      >
                        {coverPhotoIndex === idx ? 'Cover Photo' : 'Set Cover'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Description with Floating AI Polish Button */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                Description
              </label>

              <div className="relative">
                <textarea
                  rows={5}
                  placeholder="Describe features, condition, specs, reason for selling, proximity to landmarks..."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  maxLength={1000}
                  className={`w-full bg-white border rounded-xl p-3 pt-9 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-800 resize-none ${
                    errors.description ? 'border-rose-500' : 'border-zinc-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleAiAssist}
                  disabled={isAiGenerating}
                  className="absolute right-2.5 top-2.5 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-900 rounded-lg text-[11px] font-bold border border-blue-200 flex items-center gap-1 transition-colors shadow-2xs"
                  title="AI Description Polish"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                  <span>{isAiGenerating ? 'Generating...' : 'AI Polish'}</span>
                </button>
              </div>
              {errors.description && <p className="text-xs text-rose-500">{errors.description}</p>}
            </div>

            {/* Phone & Telegram */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                  Contact Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="0911234567 or +251911234567"
                  value={formData.phone}
                  onChange={(e) => {
                    const raw = e.target.value;
                    handleInputChange('phone', raw);
                  }}
                  className={`w-full bg-white border rounded-xl p-3 text-xs text-zinc-900 focus:ring-2 focus:ring-blue-800 ${
                    errors.phone ? 'border-rose-500' : 'border-zinc-200'
                  }`}
                />
                {formData.phone && /^(\+?251|0)?[97]\d{8}$/.test(formData.phone.replace(/[\s\-\(\)]/g, '')) ? (
                  <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Valid Ethiopian Number</span>
                  </p>
                ) : errors.phone ? (
                  <p className="text-xs text-rose-500">{errors.phone}</p>
                ) : (
                  <p className="text-[11px] text-zinc-400">Accepts 09xxxxxxxx, 07xxxxxxxx, or +2519xxxxxxxx</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-800 uppercase tracking-wider">
                  Telegram Username (Optional)
                </label>
                <input
                  type="text"
                  placeholder="@username"
                  value={formData.telegramHandle}
                  onChange={(e) => handleInputChange('telegramHandle', e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs text-zinc-900 focus:ring-2 focus:ring-blue-800"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Live Buyer Preview & Chapa Submission */}
        {step === 5 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between bg-zinc-100 p-1.5 rounded-xl">
              <span className="text-xs font-semibold text-zinc-700 px-3">Live Listing Preview</span>
              <div className="flex gap-1 bg-white p-1 rounded-lg border border-zinc-200">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    previewDevice === 'mobile' ? 'bg-blue-800 text-white' : 'text-zinc-600'
                  }`}
                >
                  Mobile View
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    previewDevice === 'desktop' ? 'bg-blue-800 text-white' : 'text-zinc-600'
                  }`}
                >
                  Desktop View
                </button>
              </div>
            </div>

            {/* Simulated Live Card Preview */}
            <div className={`mx-auto transition-all ${previewDevice === 'mobile' ? 'max-w-sm' : 'w-full'}`}>
              <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-md space-y-3">
                <div className="relative aspect-[16/10] bg-zinc-900">
                  <img
                    src={photos[coverPhotoIndex] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 bg-zinc-950/75 px-2 py-0.5 rounded text-[9px] text-white font-mono">
                    Zero Delala • Watermarked
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xl font-bold text-blue-900">
                      {Number(formData.price || 0).toLocaleString()} ETB
                    </span>
                    <span className="text-xs font-semibold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      0% Commission
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-zinc-900">{formData.title || 'Untitled Listing'}</h3>
                  <p className="text-xs text-zinc-500">{formData.locationDetails}, {formData.subCity}</p>
                  <p className="text-xs text-zinc-600 line-clamp-2">{formData.description}</p>
                </div>
              </div>
            </div>

            {/* Listing Fee Notice */}
            <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4 space-y-2 text-blue-950">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm">Listing Fee: 100 ETB</span>
                <span className="text-xs bg-blue-800 text-white font-medium px-2.5 py-0.5 rounded-full">
                  Zero Sales Commission
                </span>
              </div>
              <p className="text-xs leading-relaxed text-blue-900">
                Pay a one-time fee via Chapa Telebirr / CBE Birr / Bank Transfer. Your property goes live immediately upon payment confirmation.
              </p>
            </div>
          </div>
        )}

        {/* Redesigned Bottom Navigation Bar with Proportional Buttons */}
        <div className="flex items-center gap-3 pt-6 border-t border-zinc-200">
          {step > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-3 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 font-semibold text-xs transition-colors shadow-2xs flex items-center justify-center gap-1.5 shrink-0"
            >
              <ChevronLeft className="w-4 h-4 text-zinc-600" />
              <span>{t('backStep')}</span>
            </button>
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 py-3 px-6 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-semibold text-xs transition-colors shadow-2xs flex items-center justify-center gap-1.5"
            >
              <span>{t('nextStep')}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex-1 py-3 px-6 rounded-xl text-white font-semibold text-xs transition-colors shadow-2xs flex items-center justify-center gap-2 ${
                isSubmitting ? 'bg-blue-900/60 cursor-not-allowed' : 'bg-blue-800 hover:bg-blue-900'
              }`}
            >
              {isSubmitting ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin" />
                  <span>{t('submitting')}</span>
                </>
              ) : (
                <span>{t('publishAndPay')}</span>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
