import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'am';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Brand & Slogans
    appName: "Zero Delala",
    appSubName: "ዜሮ ደላላ",
    tagline: "Zero Commission Direct Property Marketplace",
    zeroCommissionNotice: "0% Commission Direct Transactions",
    
    // Navigation
    navHome: "Explore",
    navMap: "Map Search",
    navPost: "Post Ad",
    navSaved: "Saved",
    navProfile: "Profile",

    // Tabs & Filters
    allProperties: "All Properties",
    forSale: "For Sale",
    forRent: "For Rent",
    lookingFor: "Looking For",
    
    // Property Types
    condominium: "Condominium",
    apartment: "Apartment",
    villa: "Villa / House",
    studio: "Studio",
    commercial: "Commercial Space",

    // Sub-cities
    bole: "Bole",
    megenagna: "Megenagna",
    cmc: "CMC",
    ayat: "Ayat",
    kazanchis: "Kazanchis",
    piassa: "Piassa",
    gotera: "Gotera",
    sarbet: "Sarbet",
    oldAirport: "Old Airport",
    summit: "Summit",

    // Actions & Buttons
    searchPlaceholder: "Search location, property type, or area...",
    filter: "Filter",
    clearFilters: "Clear Filters",
    contactOwner: "Contact Owner via Telegram",
    callPhone: "Call Phone",
    saveProperty: "Save",
    savedProperty: "Saved",
    share: "Share",
    report: "Report",
    nextStep: "Next Step",
    backStep: "Back",
    publishAndPay: "Publish & Pay Listing Fee",
    submitting: "Processing...",
    
    // Spec Labels
    price: "Price",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    area: "Area (m²)",
    furnishing: "Furnishing",
    location: "Location",
    description: "Description",
    amenities: "Amenities",
    verifiedOwner: "Verified Owner",
    directContact: "Direct Contact",
    feeNotice: "100 ETB Listing Fee • 0% Sale Commission",

    // Post Ad Wizard
    postTitle: "Post Property Ad",
    postSubtitle: "Publish your property directly to thousands of buyers with zero commission.",
    step1Title: "Property Details",
    step2Title: "Specs & Pricing",
    step3Title: "Location & Map Pin",
    step4Title: "Photos & Watermarking",
    step5Title: "Preview & Submit",
    aiGenerateTitle: "AI Title Suggestion",
    aiGenerateDesc: "AI Description Polish",
    watermarkNote: "All uploaded photos automatically receive a clean Zero Delala watermarked seal for security.",

    // Profile & Settings
    myListings: "My Listings",
    accountSettings: "Account & Profile",
    savedItems: "Saved Properties",
    notifications: "Notification Preferences",
    languagePref: "Language (ቋንቋ)",
    privacySecurity: "Privacy & Security",
    supportRules: "Terms & Listing Rules",
    logout: "Reset Demo Session",
  },
  am: {
    // Brand & Slogans
    appName: "ዜሮ ደላላ",
    appSubName: "Zero Delala",
    tagline: "ያለ ኮሚሽን ቀጥታ የቤትና ንብረት ገበያ",
    zeroCommissionNotice: "0% ኮሚሽን ቀጥታ ግብይት",
    
    // Navigation
    navHome: "ይጎብኙ",
    navMap: "በካርታ ፈልግ",
    navPost: "ማስታወቂያ ልቀቅ",
    navSaved: "የተቀመጡ",
    navProfile: "መገለጫ",

    // Tabs & Filters
    allProperties: "ሁሉም ንብረቶች",
    forSale: "የሚሸጥ",
    forRent: "የሚከራይ",
    lookingFor: "ፈላጊ",
    
    // Property Types
    condominium: "ኮንዶሚኒየም",
    apartment: "አፓርትመንት",
    villa: "ቪላ / ቤት",
    studio: "ስቱዲዮ",
    commercial: "የንግድ ቦታ",

    // Sub-cities
    bole: "ቦሌ",
    megenagna: "መገናኛ",
    cmc: "ሲኤምሲ",
    ayat: "አያት",
    kazanchis: "ካዛንቺስ",
    piassa: "ፒያሳ",
    gotera: "ጎተራ",
    sarbet: "ሳርቤት",
    oldAirport: "ኦልድ ኤርፖርት",
    summit: "ሰሚት",

    // Actions & Buttons
    searchPlaceholder: "ቦታ፣ የንብረት አይነት ወይም አካባቢ ይፈልጉ...",
    filter: "ማጣሪያ",
    clearFilters: "ማጣሪያ አጽዳ",
    contactOwner: "በቴሌግራም ባለቤቱን ያግኙ",
    callPhone: "በስልክ ይደውሉ",
    saveProperty: "አስቀምጥ",
    savedProperty: "ተቀምጧል",
    share: "አጋራ",
    report: "ጥቆማ ይስጡ",
    nextStep: "ቀጣይ ደረጃ",
    backStep: "ተመለስ",
    publishAndPay: "አስመዝግብ እና ክፍያ ፈፅም",
    submitting: "በማስኬድ ላይ...",
    
    // Spec Labels
    price: "ዋጋ",
    bedrooms: "መኝታ ክፍሎች",
    bathrooms: "መታጠቢያ ክፍሎች",
    area: "ስፋት (ካሬ ሜ)",
    furnishing: "የዕቃ ሁኔታ",
    location: "አካባቢ",
    description: "መግለጫ",
    amenities: "መገልገያዎች",
    verifiedOwner: "የተረጋገጠ ባለቤት",
    directContact: "ቀጥታ ግንኙነት",
    feeNotice: "100 ብር የማስታወቂያ ክፍያ • 0% የሽያጭ ኮሚሽን",

    // Post Ad Wizard
    postTitle: "የቤት/ንብረት ማስታወቂያ ይልቀቁ",
    postSubtitle: "ያለ ምንም የደላላ ኮሚሽን ንብረትዎን በቀጥታ ለሺዎች ያቅርቡ::",
    step1Title: "የንብረት መረጃ",
    step2Title: "ዝርዝር እና ዋጋ",
    step3Title: "ቦታ እና ካርታ",
    step4Title: "ፎቶዎች እና ማህተም",
    step5Title: "ቅድመ እይታ እና ማረጋገጫ",
    aiGenerateTitle: "በኤአይ ርዕስ አዘጋጅ",
    aiGenerateDesc: "በኤአይ መግለጫ አሻሽል",
    watermarkNote: "ሁሉም ፎቶዎች ለደህንነት ሲባል የዜሮ ደላላ ኦፊሴላዊ ማህተም በራሳቸው ያርፍባቸዋል::",

    // Profile & Settings
    myListings: "የኔ ማስታወቂያዎች",
    accountSettings: "መገለጫ እና መለያ",
    savedItems: "የተቀመጡ ንብረቶች",
    notifications: "የማሳወቂያ ምርጫዎች",
    languagePref: "ቋንቋ (Language)",
    privacySecurity: "ደህንነት እና ግላዊነት",
    supportRules: "ህግ እና ደንቦች",
    logout: "ክፍለ-ጊዜን እንደገና ጀምር",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('zd_lang') as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('zd_lang', lang);
  };

  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'am' : 'en';
    setLanguage(nextLang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
