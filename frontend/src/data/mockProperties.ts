export interface Property {
  id: string | number;
  title: string;
  title_am?: string;
  listing_type: 'sale' | 'rent' | 'looking';
  main_category?: 'Property' | 'Land' | 'Vehicles' | 'Electronics' | 'Furniture' | 'Used Goods';
  property_type: 'Condominium' | 'Apartment' | 'Villa / House' | 'Studio' | 'Commercial space' | 'Land / Plot' | 'G+1 House' | 'G+2 House' | 'Car / Taxi' | 'Bajaj / Motorcycle' | 'Truck / Bus' | 'Phone / Tablet' | 'Laptop / Computer' | 'TV / Audio' | 'Home Appliance' | 'Sofa / Seating' | 'Bed / Bedroom' | 'Office Furniture' | 'Clothing / Fashion' | 'General Item';
  price: number;
  location: string;
  location_am?: string;
  sub_city: string;
  woreda_kebele?: string;
  available_from?: string;
  lat: number;
  lng: number;
  bedrooms?: number;
  bathrooms?: number;
  area_sqm?: number;
  furnishing?: 'Unfurnished' | 'Furnished' | 'Semi-Furnished';
  condition?: 'Brand New' | 'Like New' | 'Used (Good)' | 'Fair';
  carte_status?: 'Carte / Title Deed Ready' | 'Lease Process' | 'Sub-city Certificate' | 'No Carte';
  vehicle_details?: string;
  description: string;
  description_am?: string;
  photos: string[];
  phone: string;
  whatsapp_number?: string;
  telegram_handle?: string;
  owner_name: string;
  is_verified_owner: boolean;
  is_featured?: boolean;
  bumped_at?: string;
  amenities: string[];
  created_at: string;
  views: number;
  status?: 'active' | 'pending' | 'draft' | 'sold';
}

export const mockProperties: Property[] = [
  // REAL ESTATE / PROPERTIES
  {
    id: "prop-1",
    title: "Modern 2-Bedroom Condominium in Bole Atlas",
    title_am: "ዘመናዊ የ2 መኝታ ኮንዶሚኒየም በቦሌ አትላስ",
    listing_type: "sale",
    main_category: "Property",
    property_type: "Condominium",
    price: 8500000,
    location: "Bole Atlas, Addis Ababa",
    location_am: "ቦሌ አትላስ፣ አዲስ አበባ",
    sub_city: "Bole",
    woreda_kebele: "Woreda 03",
    lat: 8.9982,
    lng: 38.7845,
    bedrooms: 2,
    bathrooms: 2,
    area_sqm: 95,
    furnishing: "Furnished",
    description: "Spacious and brightly lit 2-bedroom condominium on the 3rd floor. Features modern kitchen, tiled bathrooms, 24/7 backup generator, and dedicated parking space. Zero agent commission direct owner sale.",
    description_am: "በ3ኛ ፎቅ ላይ የሚገኝ ሰፊ የ2 መኝታ ኮንዶሚኒየም:: ዘመናዊ ማእድ ቤት፣ የ24 ሰአት መብራት ጄኔሬተር እና የመኪና ማቆሚያ ያለው:: ያለ ኤጀንት ኮሚሽን::",
    photos: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1de2d93688?w=1000&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1000&q=80"
    ],
    phone: "0911234567",
    whatsapp_number: "+251911234567",
    telegram_handle: "abebe_owner",
    owner_name: "Abebe Tadesse",
    is_verified_owner: true,
    amenities: ["Generator", "Parking", "Elevator", "Water Tank", "Security"],
    created_at: "2026-07-28",
    views: 142,
    status: "active"
  },
  {
    id: "prop-2",
    title: "Furnished Studio Apartment near Megenagna LRT Station",
    title_am: "የተሟላ ዕቃ ያለው ስቱዲዮ አፓርትመንት መገናኛ",
    listing_type: "rent",
    main_category: "Property",
    property_type: "Studio",
    price: 28000,
    location: "Megenagna, Addis Ababa",
    location_am: "መገናኛ፣ አዲስ አበባ",
    sub_city: "Megenagna",
    woreda_kebele: "Woreda 05",
    available_from: "2026-08-01",
    lat: 9.0210,
    lng: 38.7980,
    bedrooms: 1,
    bathrooms: 1,
    area_sqm: 45,
    furnishing: "Furnished",
    description: "Cozy furnished studio apartment close to light rail transit. High-speed internet included, constant water supply, and gated compound with 24/7 security guard.",
    description_am: "ለባቡር መንገድ ቅርብ የሆነ የተሟላ ስቱዲዮ አፓርትመንት:: ኢንተርኔት እና አስተማማኝ የውሃ አቅርቦት ያለው::",
    photos: [
      "https://images.unsplash.com/photo-1502672260266-1c1de2d93688?w=1000&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1000&q=80"
    ],
    phone: "0922987654",
    whatsapp_number: "+251922987654",
    telegram_handle: "tigist_m",
    owner_name: "Tigist Alemu",
    is_verified_owner: true,
    amenities: ["Wifi", "Water Tank", "Security", "Furnished"],
    created_at: "2026-07-29",
    views: 89,
    status: "active"
  },
  {
    id: "prop-3",
    title: "Luxury G+2 Villa in CMC Sunshine Compound",
    title_am: "ቅንጡ ጂ+2 ቪላ በሲኤምሲ ሰንሻይን ግቢ",
    listing_type: "sale",
    main_category: "Property",
    property_type: "Villa / House",
    price: 45000000,
    location: "CMC Sunshine, Addis Ababa",
    location_am: "ሲኤምሲ ሰንሻይን፣ አዲስ አበባ",
    sub_city: "CMC",
    woreda_kebele: "Woreda 10",
    lat: 9.0185,
    lng: 38.8320,
    bedrooms: 5,
    bathrooms: 4,
    area_sqm: 350,
    furnishing: "Unfurnished",
    description: "Prestigious 5-bedroom G+2 villa in quiet gated community. Features master suite with jacuzzi, maid's quarters, landscaped garden, and parking for 4 cars.",
    description_am: "በፀጥታማ ግቢ ውስጥ የሚገኝ 5 መኝታ ቤት ያለው ቪላ:: ጃኩዚ፣ የሰራተኛ ክፍል፣ ውብ አትክልት ቦታ እና 4 መኪና ማቆሚያ ያለው::",
    photos: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80"
    ],
    phone: "0933112233",
    telegram_handle: "dawit_villas",
    owner_name: "Dawit Gebre",
    is_verified_owner: true,
    amenities: ["Garden", "Parking", "Maid Quarter", "Security", "Jacuzzi"],
    created_at: "2026-07-25",
    views: 310,
    status: "active"
  },
  {
    id: "prop-4",
    title: "Affordable 1-Bedroom Condo in Ayat Real Estate Area",
    title_am: "ተመጣጣኝ የ1 መኝታ ኮንዶ አያት",
    listing_type: "rent",
    main_category: "Property",
    property_type: "Condominium",
    price: 15000,
    location: "Ayat Zone 2, Addis Ababa",
    location_am: "አያት ዞን 2፣ አዲስ አበባ",
    sub_city: "Ayat",
    available_from: "2026-08-05",
    lat: 9.0350,
    lng: 38.8650,
    bedrooms: 1,
    bathrooms: 1,
    area_sqm: 52,
    furnishing: "Unfurnished",
    description: "Clean and quiet 1-bedroom unit in Ayat. Ground floor access, close to main taxi stand and local markets. Perfect for young professionals or couples.",
    description_am: "በአያት አካባቢ የሚገኝ ንጹህ የ1 መኝታ ቤት:: ለታክሲ ተራ እና ለገበያ ቅርብ የሆነ::",
    photos: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1000&q=80"
    ],
    phone: "0944556677",
    telegram_handle: "meron_ayat",
    owner_name: "Meron Kassa",
    is_verified_owner: false,
    amenities: ["Water Tank", "Balcony"],
    created_at: "2026-07-27",
    views: 64,
    status: "active"
  },
  {
    id: "prop-5",
    title: "Prime Commercial Ground Space in Kazanchis Financial District",
    title_am: "ዋና የንግድ ቦታ በካዛንቺስ",
    listing_type: "rent",
    main_category: "Property",
    property_type: "Commercial space",
    price: 120000,
    location: "Kazanchis Main St, Addis Ababa",
    location_am: "ካዛንቺስ ዋና መንገድ፣ አዲስ አበባ",
    sub_city: "Kazanchis",
    lat: 9.0150,
    lng: 38.7650,
    bedrooms: 0,
    bathrooms: 2,
    area_sqm: 140,
    furnishing: "Unfurnished",
    description: "140 sqm open-floor commercial space suitable for bank branch, showroom, café, or corporate headquarters. High foot traffic and street front visibility.",
    description_am: "140 ካሬ ሜትር የንግድ ቦታ ለባንክ፣ ለሾውሩም ወይም ለቢሮ የሚሆን በዋና መንገድ ዳር::",
    photos: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1000&q=80"
    ],
    phone: "0911998877",
    telegram_handle: "samuel_biz",
    owner_name: "Samuel Bekele",
    is_verified_owner: true,
    amenities: ["Generator", "Parking", "Security", "Roadside"],
    created_at: "2026-07-26",
    views: 205,
    status: "active"
  },
  {
    id: "prop-6",
    title: "3-Bedroom Modern Apartment in Sarbet Near AU",
    title_am: "የ3 መኝታ ዘመናዊ አፓርትመንት ሳርቤት",
    listing_type: "rent",
    main_category: "Property",
    property_type: "Apartment",
    price: 65000,
    location: "Sarbet, Near African Union, Addis Ababa",
    location_am: "ሳርቤት፣ ከአፍሪካ ህብረት ቅርብ",
    sub_city: "Sarbet",
    lat: 8.9880,
    lng: 38.7420,
    bedrooms: 3,
    bathrooms: 3,
    area_sqm: 160,
    furnishing: "Semi-Furnished",
    description: "High-end apartment building near African Union. City skyline views, modern kitchen appliances, security staff, and reliable water reserve system.",
    description_am: "ከአፍሪካ ህብረት አቅራቢያ የሚገኝ ከፍተኛ ደረጃ ያለው አፓርትመንት:: ውብ የአዲስ አበባ እይታ ያለው::",
    photos: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&q=80"
    ],
    phone: "0912334455",
    telegram_handle: "solomon_au",
    owner_name: "Solomon Worku",
    is_verified_owner: true,
    amenities: ["Elevator", "Generator", "Balcony", "Security"],
    created_at: "2026-07-28",
    views: 118,
    status: "active"
  },
  {
    id: "prop-7",
    title: "URGENT: Looking for 2-Bed Furnished Apartment in Bole / Atlas",
    title_am: "አስቸኳይ: ቦሌ አትላስ አካባቢ የ2 መኝታ ቤት አፓርትመንት ፈላጊ",
    listing_type: "looking",
    main_category: "Property",
    property_type: "Apartment",
    price: 45000,
    location: "Bole or Atlas area, Addis Ababa",
    location_am: "ቦሌ ወይም አትላስ አካባቢ",
    sub_city: "Bole",
    lat: 8.9950,
    lng: 38.7800,
    bedrooms: 2,
    bathrooms: 2,
    area_sqm: 80,
    furnishing: "Furnished",
    description: "Diplomat family looking for a clean, secure 2-bedroom furnished apartment near Bole/Atlas for immediate 1-year contract. Budget up to 45,000 ETB/mo. Direct owners please message on Telegram.",
    description_am: "ለቦሌ አካባቢ ቅርብ የሆነ የ2 መኝታ ቤት የተሟላ አፓርትመንት በወር እስከ 45,000 ብር የሚከራይ አስቸኳይ ፈላጊ:: ቀጥታ ባለቤቶች ያግኙኝ::",
    photos: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1000&q=80"
    ],
    phone: "0911776655",
    telegram_handle: "henok_buyer",
    owner_name: "Henok Tesfaye (Tenant Seeking)",
    is_verified_owner: true,
    amenities: ["Furnished", "Elevator", "Generator", "Security"],
    created_at: "2026-07-29",
    views: 95,
    status: "active"
  },

  // LAND & PLOTS
  {
    id: "prop-10",
    title: "500 m² Prime Residential Land in Summit (Full Carte / Title Deed)",
    title_am: "500 ካሬ ሜትር ለመኖሪያ የሚሆን መሬት በሱሚት (ካርታ ያለው)",
    listing_type: "sale",
    main_category: "Land",
    property_type: "Land / Plot",
    price: 18500000,
    location: "Summit Coca, Addis Ababa",
    location_am: "ሱሚት ኮካ፣ አዲስ አበባ",
    sub_city: "Summit",
    woreda_kebele: "Woreda 06",
    lat: 9.0290,
    lng: 38.8450,
    area_sqm: 500,
    carte_status: "Carte / Title Deed Ready",
    description: "500 square meter flat residential land plot with 100% verified sub-city carte title deed. Wide 12m asphalt road access, electricity and water line connected nearby. Ready for immediate villa or apartment construction. 0% broker fee.",
    description_am: "500 ካሬ ሜትር ዝግጁ የመኖሪያ ቦታ በሱሚት ኮካ:: ሙሉ ህጋዊ ካርታ ያለው፣ የ12 ሜትር መንገድ መግቢያ ያለው::",
    photos: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000&q=80"
    ],
    phone: "0912334455",
    whatsapp_number: "+251912334455",
    telegram_handle: "land_owner_summit",
    owner_name: "Dawit Worku",
    is_verified_owner: true,
    amenities: ["Asphalt Road", "Electricity Line", "Water Supply"],
    created_at: "2026-07-29",
    views: 420,
    status: "active"
  },
  {
    id: "prop-14",
    title: "350 m² Corner Residential Plot in Bole Bulbula",
    title_am: "350 ካሬ ሜትር የጥግ ቦታ በቦሌ ቡልቡላ",
    listing_type: "sale",
    main_category: "Land",
    property_type: "Land / Plot",
    price: 12500000,
    location: "Bole Bulbula Ring Road, Addis Ababa",
    location_am: "ቦሌ ቡልቡላ፣ አዲስ አበባ",
    sub_city: "Bole Bulbula",
    woreda_kebele: "Woreda 12",
    lat: 8.9680,
    lng: 38.7750,
    area_sqm: 350,
    carte_status: "Carte / Title Deed Ready",
    description: "Corner residential plot close to main Ring Road in Bole Bulbula. Excellent shape, clear boundaries, ideal for building modern G+1 or G+2 residential home.",
    description_am: "በቦሌ ቡልቡላ ለዋና መንገድ ቅርብ የሆነ 350 ካሬ ሜትር የጥግ ቦታ:: ህጋዊ ካርታ ያለው::",
    photos: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000&q=80"
    ],
    phone: "0911442200",
    telegram_handle: "kassahun_land",
    owner_name: "Kassahun Tilahun",
    is_verified_owner: true,
    amenities: ["Corner Plot", "Asphalt Access", "Water Supply"],
    created_at: "2026-07-30",
    views: 188,
    status: "active"
  },

  // VEHICLES
  {
    id: "prop-9",
    title: "Toyota Vitz 2019 Automatic (Clean Title, Low Mileage)",
    title_am: "ቶዮታ ቪትዝ 2019 ኦቶማቲክ (በጣም ንጹህ መኪና)",
    listing_type: "sale",
    main_category: "Vehicles",
    property_type: "Car / Taxi",
    price: 2450000,
    location: "CMC Michael, Addis Ababa",
    location_am: "ሲኤምሲ ሚካኤል፣ አዲስ አበባ",
    sub_city: "CMC",
    lat: 9.0180,
    lng: 38.8250,
    condition: "Like New",
    vehicle_details: "Automatic • Petrol • 42,000 km",
    description: "Personal Toyota Vitz 2019 model in pristine condition. Original engine, clean interior, new tires, full service history at MoENCo. Zero commission direct seller.",
    description_am: "የግል ቶዮታ ቪትዝ 2019 ሞዴል:: ኦሪጅናል ሞተር፣ አዲስ ጎማ፣ አነስተኛ ኪሎሜትር የሄደች:: ያለምንም ደላላ ኮሚሽን::",
    photos: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1000&q=80"
    ],
    phone: "0911889900",
    whatsapp_number: "+251911889900",
    telegram_handle: "samuel_cars",
    owner_name: "Samuel Tilahun",
    is_verified_owner: true,
    amenities: ["AC", "Bluetooth", "Backup Camera"],
    created_at: "2026-07-30",
    views: 310,
    status: "active"
  },
  {
    id: "prop-15",
    title: "Suzuki Dzire 2022 Manual (Code 2, 18,000 km)",
    title_am: "ሱዙኪ ዲዛየር 2022 ማኑዋል (ኮድ 2)",
    listing_type: "sale",
    main_category: "Vehicles",
    property_type: "Car / Taxi",
    price: 3100000,
    location: "Bole Brass, Addis Ababa",
    location_am: "ቦሌ ብራስ፣ አዲስ አበባ",
    sub_city: "Bole",
    lat: 8.9910,
    lng: 38.7810,
    condition: "Like New",
    vehicle_details: "Manual • Petrol • 18,000 km",
    description: "Code 2 Suzuki Dzire 2022 model. Extremely low fuel consumption, smooth clutch, full window tint, touchscreen audio display. Selling directly by first owner.",
    description_am: "ኮድ 2 ሱዙኪ ዲዛየር 2022 ሞዴል:: ነዳጅ ቆጣቢ፣ ንጹህ የመኪና አካል:: ከነባለቤቱ::",
    photos: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000&q=80"
    ],
    phone: "0977112233",
    telegram_handle: "yared_suzuki",
    owner_name: "Yared Fikre",
    is_verified_owner: true,
    amenities: ["Touchscreen", "AC", "Fuel Saver"],
    created_at: "2026-07-31",
    views: 245,
    status: "active"
  },
  {
    id: "prop-16",
    title: "TVS King 3-Wheel Bajaj 2021 (Low Mileage, Great Condition)",
    title_am: "ቲቪኤስ ባጃጅ 2021 በጥሩ ሁኔታ ላይ ያለ",
    listing_type: "sale",
    main_category: "Vehicles",
    property_type: "Bajaj / Motorcycle",
    price: 420000,
    location: "Kolfe Keraniyo, Addis Ababa",
    location_am: "ኮልፌ ኬራኒዮ፣ አዲስ አበባ",
    sub_city: "Kolfe Keraniyo",
    lat: 9.0050,
    lng: 38.7120,
    condition: "Used (Good)",
    vehicle_details: "Manual • Petrol • TVS King 200cc",
    description: "Reliable TVS King Bajaj 2021 model. Well maintained engine, new seat covers, good tires. Ready for immediate work or income generation.",
    description_am: "ቲቪኤስ ባጃጅ 2021 ሞዴል:: በጥሩ የሞተር ሁኔታ ላይ ያለ፣ አዲስ የሲት ከቨር የተደረገለት::",
    photos: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1000&q=80"
    ],
    phone: "0911009988",
    telegram_handle: "mula_bajaj",
    owner_name: "Mulatu Desta",
    is_verified_owner: false,
    amenities: ["Spare Tire", "Seat Cover"],
    created_at: "2026-07-29",
    views: 178,
    status: "active"
  },

  // ELECTRONICS & PHONES
  {
    id: "prop-11",
    title: "iPhone 15 Pro Max 256GB Natural Titanium (Sealed Box)",
    title_am: "አይፎን 15 ፕሮ ማክስ 256ጂቢ (በካርቶኑ ያለ)",
    listing_type: "sale",
    main_category: "Electronics",
    property_type: "Phone / Tablet",
    price: 185000,
    location: "Bole Medhanialem, Addis Ababa",
    location_am: "ቦሌ መድኃኔዓለም፣ አዲስ አበባ",
    sub_city: "Bole",
    lat: 8.9910,
    lng: 38.7890,
    condition: "Brand New",
    description: "Brand new factory sealed Apple iPhone 15 Pro Max 256GB in Natural Titanium. Physical SIM + eSIM model. 1 Year Apple warranty. Direct importer with receipt.",
    description_am: "አዲስ በካርቶን ያለ አይፎን 15 ፕሮ ማክስ 256ጂቢ:: የ1 አመት ዋስትና ያለው:: በካሽ ወይም በባንክ ማስተላለፍ::",
    photos: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000&q=80"
    ],
    phone: "0930112233",
    whatsapp_number: "+251930112233",
    telegram_handle: "muni_tech",
    owner_name: "Munir Ahmed",
    is_verified_owner: true,
    amenities: ["Warranty", "Original Box", "Receipt"],
    created_at: "2026-07-30",
    views: 180,
    status: "active"
  },
  {
    id: "prop-17",
    title: "MacBook Pro 14-Inch M3 Chip (16GB RAM / 512GB SSD)",
    title_am: "ማክቡክ ፕሮ 14-ኢንች ኤም3 ቺፕ (በጣም ንጹህ)",
    listing_type: "sale",
    main_category: "Electronics",
    property_type: "Laptop / Computer",
    price: 165000,
    location: "Megenagna Plaza, Addis Ababa",
    location_am: "መገናኛ፣ አዲስ አበባ",
    sub_city: "Megenagna",
    lat: 9.0220,
    lng: 38.8000,
    condition: "Like New",
    description: "Apple MacBook Pro 14-inch Space Gray M3 Chip, 16GB Unified Memory, 512GB SSD. Battery count only 18 cycles. Comes with original 70W MagSafe charger and box.",
    description_am: "ማክቡክ ፕሮ 14 ኢንች ኤም3:: 16ጂቢ ራም እና 512ጂቢ ኤስኤስዲ:: የባትሪ ካውንት 18 ብቻ:: ከነቻርጀሩ::",
    photos: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1000&q=80"
    ],
    phone: "0911667788",
    telegram_handle: "laptop_addis",
    owner_name: "Elias Haile",
    is_verified_owner: true,
    amenities: ["Original Charger", "Box Included"],
    created_at: "2026-07-31",
    views: 290,
    status: "active"
  },
  {
    id: "prop-18",
    title: "Sony Bravia 65-Inch 4K UHD Smart Android TV (Sealed)",
    title_am: "ሶኒ ብራቪያ 65 ኢንች ፎርኬ ስማርት ቲቪ",
    listing_type: "sale",
    main_category: "Electronics",
    property_type: "TV / Audio",
    price: 110000,
    location: "CMC Garad Mall, Addis Ababa",
    location_am: "ሲኤምሲ ገራድ ሞል፣ አዲስ አበባ",
    sub_city: "CMC",
    lat: 9.0190,
    lng: 38.8280,
    condition: "Brand New",
    description: "Sony Bravia 65-Inch X80K 4K HDR Smart Google TV. Voice remote, built-in Chromecast, Dolby Vision, 120Hz refresh rate. Brand new sealed in box.",
    description_am: "አዲስ በካርቶን ያለ ሶኒ ብራቪያ 65 ኢንች ስማርት ቲቪ:: ቮይስ ሪሞት እና ፎርኬ የቪዲዮ ጥራት ያለው::",
    photos: [
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1000&q=80"
    ],
    phone: "0929887766",
    telegram_handle: "sony_tv_addis",
    owner_name: "Robel Kebede",
    is_verified_owner: true,
    amenities: ["Voice Remote", "Warranty", "Wall Mount"],
    created_at: "2026-07-30",
    views: 165,
    status: "active"
  },

  // FURNITURE
  {
    id: "prop-12",
    title: "Luxury 7-Seater L-Shape Leather Sofa Set (Imported)",
    title_am: "ዘመናዊ የቆዳ ሶፋ በከፊል አዲስ (7 ሰው የሚያስቀምጥ)",
    listing_type: "sale",
    main_category: "Furniture",
    property_type: "Sofa / Seating",
    price: 85000,
    location: "Kazanchis Total, Addis Ababa",
    location_am: "ካዛንችስ ቶታል፣ አዲስ አበባ",
    sub_city: "Kazanchis",
    lat: 9.0150,
    lng: 38.7650,
    condition: "Like New",
    description: "Custom imported high-quality genuine leather L-Shape sofa with matching glass coffee table. Used for only 6 months in expat home. Moving sale, urgent.",
    description_am: "በጣም በጥሩ ሁኔታ ላይ ያለ የቆዳ ኤል-ሼፕ ሶፋ ከነመሃል ጠረጴዛው:: የሀገር ውጭ እቃ:: አጣዳፊ ሽያጭ::",
    photos: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1000&q=80"
    ],
    phone: "0911556677",
    whatsapp_number: "+251911556677",
    telegram_handle: "marta_home",
    owner_name: "Marta Bekele",
    is_verified_owner: true,
    amenities: ["Glass Table", "Leather Cushion"],
    created_at: "2026-07-28",
    views: 210,
    status: "active"
  },
  {
    id: "prop-19",
    title: "Orthopedic King Size Bed (2m x 2m) + Mahogany Wardrobe",
    title_am: "ኦርቶፔዲክ አልጋ ከነ ቁምሳጥኑ (2ሜ x 2ሜ)",
    listing_type: "sale",
    main_category: "Furniture",
    property_type: "Bed / Bedroom",
    price: 120000,
    location: "Gerji Imperial, Addis Ababa",
    location_am: "ገርጂ ኢምፔሪያል፣ አዲስ አበባ",
    sub_city: "Gerji",
    lat: 9.0010,
    lng: 38.8050,
    condition: "Brand New",
    description: "Solid mahogany wood king size bed (200cm x 200cm) with thick high-density orthopedic mattress and matching 4-door wardrobe with mirror.",
    description_am: "አዲስ ከጠንካራ እንጨት የተሰራ አልጋ ከነኦርቶፔዲክ ፍራሹ እና 4 በር ቁምሳጥኑ::",
    photos: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&q=80"
    ],
    phone: "0912990011",
    telegram_handle: "wood_craft_addis",
    owner_name: "Binyam Worku",
    is_verified_owner: true,
    amenities: ["Orthopedic Mattress", "Mirror Wardrobe"],
    created_at: "2026-07-31",
    views: 130,
    status: "active"
  },

  // USED GOODS
  {
    id: "prop-13",
    title: "Bosch 8kg Automatic Washing Machine (Front Load)",
    title_am: "ቦሽ 8 ኪሎ አውቶማቲክ የልብስ ማጠቢያ ማሽን",
    listing_type: "sale",
    main_category: "Used Goods",
    property_type: "Home Appliance",
    price: 65000,
    location: "Gerji Sunshine, Addis Ababa",
    location_am: "ገርጂ ሳንሻይን፣ አዲስ አበባ",
    sub_city: "Gerji",
    lat: 9.0020,
    lng: 38.8100,
    condition: "Used (Good)",
    description: "German made Bosch 8kg front load energy-efficient automatic washing machine. Excellent working condition, quiet inverter motor. Selling due to house relocation.",
    description_am: "ጀርመን ሰራሽ ቦሽ የልብስ ማጠቢያ ማሽን በጥሩ ሁኔታ ላይ ያለ:: ጸጥተኛ ኤሌክትሪክ ቆጣቢ::",
    photos: [
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=1000&q=80"
    ],
    phone: "0920334455",
    whatsapp_number: "+251920334455",
    telegram_handle: "solomon_sale",
    owner_name: "Solomon Kassa",
    is_verified_owner: true,
    amenities: ["Inverter Motor", "Energy Saver"],
    created_at: "2026-07-29",
    views: 155,
    status: "active"
  },
  {
    id: "prop-20",
    title: "Canon EOS 80D DSLR Camera with 18-135mm IS USM Lens",
    title_am: "ካኖን 80ዲ ካሜራ ከነ ሌንሱ (በጣም ንጹህ)",
    listing_type: "sale",
    main_category: "Used Goods",
    property_type: "General Item",
    price: 78000,
    location: "Piassa Cathedral, Addis Ababa",
    location_am: "ፒያሳ፣ አዲስ አበባ",
    sub_city: "Piassa",
    lat: 9.0300,
    lng: 38.7520,
    condition: "Like New",
    description: "Canon EOS 80D 24.2 MP DSLR camera with 18-135mm Nano USM lens, 64GB SanDisk Extreme SD card, 2 batteries, charger, and original Canon bag. Perfect for studio photography.",
    description_am: "ካኖን 80ዲ ካሜራ ከነ 18-135mm ሌንሱ:: 2 ባትሪ፣ ቻርጀር እና የካሜራ ቦርሳ ያለው::",
    photos: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000&q=80"
    ],
    phone: "0911778899",
    telegram_handle: "photo_gear_et",
    owner_name: "Natnael Tadesse",
    is_verified_owner: true,
    amenities: ["2 Batteries", "Memory Card", "Camera Bag"],
    created_at: "2026-07-30",
    views: 140,
    status: "active"
  }
];
