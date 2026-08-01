import React, { useState } from 'react';
import { Property } from '../data/mockProperties';
import { useLanguage } from '../context/LanguageContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import {
  X,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Phone,
  Send,
  Bookmark,
  Share2,
  ShieldCheck,
  Check,
  Calendar,
  Eye,
  Flag,
  ChevronLeft,
  ChevronRight,
  Info,
  MessageCircle,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyDetailModal({ property, onClose }: PropertyDetailModalProps) {
  const { language, t } = useLanguage();
  const { isSaved, toggleSave } = useSavedProperties();
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSuccess, setReportSuccess] = useState(false);

  if (!property) return null;

  const saved = isSaved(property.id);
  const photos = property.photos && property.photos.length > 0
    ? property.photos
    : ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1000&q=80'];

  const formattedPrice = Number(property.price).toLocaleString();
  const titleText = language === 'am' && property.title_am ? property.title_am : property.title;
  const descText = language === 'am' && property.description_am ? property.description_am : property.description;
  const locationText = language === 'am' && property.location_am ? property.location_am : property.location;

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(property.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: titleText,
        text: `${titleText} - ${formattedPrice} ETB | Zero Delala`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Listing link copied to clipboard!');
    }
  };

  const handleOpenTelegram = () => {
    const handle = property.telegram_handle || 'YourDelalaBot';
    const text = encodeURIComponent(`Hi, I am interested in your listing on Zero Delala: "${property.title}" (${formattedPrice} ETB)`);
    window.open(`https://t.me/${handle.replace('@', '')}?text=${text}`, '_blank');
  };

  const handleOpenWhatsApp = () => {
    const rawNum = property.whatsapp_number || property.phone || '0911234567';
    let formatted = rawNum.replace(/\D/g, '');
    if (formatted.startsWith('0')) {
      formatted = '251' + formatted.slice(1);
    }
    const text = encodeURIComponent(`Hello! I am interested in your listing on Zero Delala:\n*${titleText}* (ID: #${property.id})\nPrice: ${formattedPrice} ETB\nLocation: ${locationText}\n\nIs this still available?`);
    window.open(`https://wa.me/${formatted}?text=${text}`, '_blank');
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReason) return;
    setReportSuccess(true);
    setTimeout(() => {
      setShowReportModal(false);
      setReportSuccess(false);
      setSelectedReason('');
      setReportDetails('');
    }, 2200);
  };

  const reportReasons = [
    'Spam',
    'Incorrect Price',
    'Sold',
    'Broker / Delala Surcharge',
    'Fake Photos or False Specs',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-zinc-950/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 w-full max-w-3xl max-h-[92vh] rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col shadow-2xl relative">
        {/* Sticky Modal Top Bar */}
        <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-zinc-900 z-10 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              0% Commission Direct
            </span>
            {property.is_verified_owner && (
              <span className="flex items-center gap-1 text-xs text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                Verified Owner
              </span>
            )}
            {property.is_featured && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-amber-500 text-white shadow-2xs">
                🔥 Bumped / Featured
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleSave(property.id)}
              className={`p-2 rounded-full border transition-colors ${
                saved ? 'bg-blue-800 text-white border-blue-800' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
              title={saved ? t('savedProperty') : t('saveProperty')}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              title={t('share')}
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6">
          {/* Photo Gallery & Watermark Preview */}
          <div className="space-y-2">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-zinc-900 rounded-xl overflow-hidden group">
              <img
                src={photos[activePhotoIndex]}
                alt={titleText}
                className="w-full h-full object-cover"
              />

              {/* Watermark Seal */}
              <div className="absolute bottom-3 right-3 bg-zinc-950/75 backdrop-blur-md px-3 py-1 rounded-md border border-white/10 text-xs text-white font-medium flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span>Zero Delala • ዜሮ ደላላ</span>
              </div>

              {/* Photo Nav Arrows if multiple */}
              {photos.length > 1 && (
                <>
                  <button
                    onClick={() => setActivePhotoIndex((prev) => (prev > 0 ? prev - 1 : photos.length - 1))}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-900/60 text-white hover:bg-zinc-900/90 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActivePhotoIndex((prev) => (prev < photos.length - 1 ? prev + 1 : 0))}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-900/60 text-white hover:bg-zinc-900/90 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {photos.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {photos.map((url, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      activePhotoIndex === idx ? 'border-blue-800 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pricing & Header info */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl sm:text-3xl font-bold text-blue-900 dark:text-blue-400 tracking-tight">
                    {formattedPrice} <span className="text-sm font-normal text-zinc-600 dark:text-zinc-400">ETB</span>
                    {property.listing_type === 'rent' && <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400"> / month</span>}
                  </span>
                  {property.area_sqm > 0 && (
                    <span className="text-xs bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800 px-2 py-0.5 rounded-md font-semibold">
                      {Math.round(property.price / property.area_sqm).toLocaleString()} ETB/m²
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-800 dark:text-blue-400 shrink-0" />
                    <span>{locationText}</span>
                  </div>
                  {property.woreda_kebele && (
                    <span className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-0.5 rounded font-medium border border-zinc-200 dark:border-zinc-700">
                      Woreda/Kebele: {property.woreda_kebele}
                    </span>
                  )}
                  {property.available_from && (
                    <span className="text-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded font-medium border border-emerald-200 dark:border-emerald-800">
                      Available from: {property.available_from}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right text-xs text-zinc-500 dark:text-zinc-400 space-y-1">
                <div className="flex items-center gap-1 justify-end">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Posted {property.created_at || 'Recently'}</span>
                </div>
                <div className="flex items-center gap-1 justify-end">
                  <Eye className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{property.views || 42} views</span>
                </div>
              </div>
            </div>

            <h1 className="text-lg sm:text-xl font-semibold text-zinc-900 dark:text-zinc-100 pt-1">
              {titleText}
            </h1>
          </div>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200/80 dark:border-zinc-700 text-sm">
            {(!property.main_category || property.main_category === 'Property') && (
              <>
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <Bed className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t('bedrooms')}</div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{property.bedrooms ?? 'N/A'} Bed</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <Bath className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t('bathrooms')}</div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{property.bathrooms ?? 'N/A'} Bath</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t('area')}</div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{property.area_sqm || 'N/A'} m²</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <Info className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t('furnishing')}</div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{property.furnishing || 'Standard'}</div>
                  </div>
                </div>
              </>
            )}

            {property.main_category === 'Land' && (
              <>
                <div className="flex items-center gap-2.5 col-span-2">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Plot Size</div>
                    <div className="font-bold text-zinc-900 dark:text-zinc-100">{property.area_sqm || 'N/A'} m²</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 col-span-2">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Carte / Title Deed Status</div>
                    <div className="font-bold text-blue-900 dark:text-blue-400">{property.carte_status || 'Carte Ready'}</div>
                  </div>
                </div>
              </>
            )}

            {property.main_category === 'Vehicles' && (
              <>
                <div className="flex items-center gap-2.5 col-span-2">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <Info className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Vehicle Specs</div>
                    <div className="font-bold text-zinc-900 dark:text-zinc-100">{property.vehicle_details || property.property_type}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 col-span-2">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Condition</div>
                    <div className="font-bold text-emerald-800 dark:text-emerald-400">{property.condition || 'Good Condition'}</div>
                  </div>
                </div>
              </>
            )}

            {['Electronics', 'Furniture', 'Used Goods'].includes(property.main_category || '') && (
              <>
                <div className="flex items-center gap-2.5 col-span-2">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <Info className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Sub Category</div>
                    <div className="font-bold text-zinc-900 dark:text-zinc-100">{property.property_type}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 col-span-2">
                  <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700 text-blue-800 dark:text-blue-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Condition</div>
                    <div className="font-bold text-emerald-800 dark:text-emerald-400">{property.condition || 'Used'}</div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t('description')}</h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line bg-zinc-50/50 dark:bg-zinc-800/40 p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800">
              {descText}
            </p>
          </div>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t('amenities')}</h3>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-medium border border-zinc-200/80 dark:border-zinc-700"
                  >
                    <Check className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Location Map Placeholder / Coordinates */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t('location')}</h3>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                {property.sub_city} • Lat {property.lat || 9.02}, Lng {property.lng || 38.78}
              </span>
            </div>
            <div className="h-40 bg-zinc-100 dark:bg-zinc-800/80 rounded-xl border border-zinc-200 dark:border-zinc-700 flex flex-col items-center justify-center text-center p-4 text-zinc-500 space-y-1">
              <MapPin className="w-6 h-6 text-blue-800 dark:text-blue-400 animate-bounce" />
              <div className="text-xs font-medium text-zinc-800 dark:text-zinc-200">{locationText}</div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Exact pinpoint verified via Zero Delala GPS mapping</div>
            </div>
          </div>

          {/* Report Button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setShowReportModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-500 hover:text-rose-600 hover:border-rose-300 dark:hover:border-rose-900 transition-colors"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>Report this Ad</span>
            </button>
          </div>
        </div>

        {/* Direct Contact Sticky Footer */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 flex items-center justify-center font-bold text-sm">
              {property.owner_name ? property.owner_name[0] : 'O'}
            </div>
            <div className="leading-tight">
              <div className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{property.owner_name || 'Property Owner'}</div>
              <div className="text-[11px] text-blue-800 dark:text-blue-400 font-medium">Direct Seller (0% Commission)</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:flex-1 justify-end">
            <button
              onClick={handleCopyPhone}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-medium transition-colors"
            >
              <Phone className="w-4 h-4 text-blue-800 dark:text-blue-400" />
              <span>{copiedPhone ? 'Copied!' : property.phone || '0911234567'}</span>
            </button>

            <button
              onClick={handleOpenWhatsApp}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors shadow-xs"
              title="Contact Seller via WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={handleOpenTelegram}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-medium transition-colors shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>{t('contactOwner')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-60 bg-zinc-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Flag className="w-5 h-5 text-rose-600" />
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">Report this Ad</h3>
              </div>
              <button
                onClick={() => setShowReportModal(false)}
                className="p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reportSuccess ? (
              <div className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Report Submitted</span>
                </div>
                <p>
                  Thank you for helping maintain marketplace quality! Our moderation team will review this ad within 2 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReport} className="space-y-4">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Please select the reason for reporting <span className="font-semibold text-zinc-900 dark:text-zinc-100">"{titleText}"</span>:
                </p>

                <div className="space-y-2 text-xs">
                  {reportReasons.map((reason) => (
                    <label
                      key={reason}
                      onClick={() => setSelectedReason(reason)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedReason === reason
                          ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 font-bold'
                          : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700/50'
                      }`}
                    >
                      <span>{reason}</span>
                      <input
                        type="radio"
                        name="reportReason"
                        value={reason}
                        checked={selectedReason === reason}
                        onChange={() => setSelectedReason(reason)}
                        className="accent-rose-600"
                      />
                    </label>
                  ))}
                </div>

                <div className="space-y-1 text-xs">
                  <label className="font-medium text-zinc-700 dark:text-zinc-300">
                    Additional Details (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Provide any additional context for our moderation team..."
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    className="w-full p-2.5 bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 text-xs focus:ring-2 focus:ring-rose-600 resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!selectedReason}
                    className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white rounded-xl transition-colors shadow-2xs"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

