export type Language = 'hinglish' | 'en';

export type DesignCategory = 'all' | 'floor' | 'kitchen-bath' | 'marble-granite' | 'stairs-porch';

export interface DesignItem {
  id: string;
  category: Exclude<DesignCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  title: string;
  titleEn: string;
  size: string;
  finish: string;
  rateRange: string;
  pricePerSqFtMin: number;
  pricePerSqFtMax: number;
  fittingPerSqFt: number;
  recommendedSizeKey: TileSizeKey;
  imageUrl: string;
  fallbackGradient: string;
  description: Record<Language, string>;
  highlights: Record<Language, string[]>;
}

export type TileSizeKey = '2x4' | '2x2' | '12x18' | 'slab';

export interface TileSizeSpec {
  key: TileSizeKey;
  label: Record<Language, string>;
  coveragePerBoxSqFt: number;
  unitLabel: Record<Language, string>;
  materialRateMin: number;
  materialRateMax: number;
  fittingRateMin: number;
  fittingRateMax: number;
}

export type ServiceMode = 'fitting-only' | 'tiles-and-fitting' | 'marble-and-fitting';

export interface CalculatorEstimate {
  lengthFt: number;
  widthFt: number;
  netAreaSqFt: number;
  wastagePct: number;
  effectiveAreaSqFt: number;
  tileSizeKey: TileSizeKey;
  unitsNeeded: number;
  unitLabel: string;
  serviceMode: ServiceMode;
  fittingCostMin: number;
  fittingCostMax: number;
  materialCostMin: number;
  materialCostMax: number;
  totalMin: number;
  totalMax: number;
}

export interface StoneSwatch {
  id: string;
  name: string;
  origin: string;
  finish: string;
  hexPrimary: string;
  hexVeins: string;
  category: Exclude<DesignCategory, 'all'>;
}

export const SHOWROOM_CONTACT = {
  brandName: 'Harish Home Flooring & Fitting',
  shortWordmark: 'Harish Home Flooring',
  subBrand: 'Decor Stone & Tile Hub',
  address: 'Pataleshwar, Chhota Baba Mandir, Chhindwara (M.P.)',
  phoneDisplay: '+91 9131530687',
  phoneRaw: '919131530687',
  hours: {
    hinglish: 'Somwar – Raviwar · Subah 9:00 se Raat 8:30',
    en: 'Mon – Sun · 9:00 AM – 8:30 PM',
  },
};

export const GENERATED_IMAGES = {
  heroFitting: '/src/assets/images/hero_tile_marble_fitting_1796137462435.jpg',
  royalWhiteMarble: '/src/assets/images/design_royal_white_marble_1796137461421.jpg',
  bathroom3dWall: '/src/assets/images/design_3d_bathroom_wall_1796137463135.jpg',
  blackGalaxyGranite: '/src/assets/images/design_black_galaxy_granite_1796137462464.jpg',
  staircasePorch: '/src/assets/images/design_staircase_porch_stone_1796137463450.jpg',
  craftTeam: '/src/assets/images/craft_tile_fitting_team_1796137463577.jpg',
};

export const DESIGN_ITEMS: DesignItem[] = [
  {
    id: 'royal-white-marble',
    category: 'floor',
    categoryLabel: { hinglish: 'Floor Tiles', en: 'Floor Tiles' },
    title: 'Royal White Marble Finish',
    titleEn: 'Royal White Italian Marble Finish',
    size: '2×4 ft',
    finish: 'High Glossy',
    rateRange: '₹52 – ₹85 / sq.ft',
    pricePerSqFtMin: 52,
    pricePerSqFtMax: 85,
    fittingPerSqFt: 20,
    recommendedSizeKey: '2x4',
    imageUrl: GENERATED_IMAGES.royalWhiteMarble,
    fallbackGradient: 'from-amber-100 via-stone-100 to-amber-50',
    description: {
      hinglish:
        'Drawing room aur hall ke liye mirror-shine Italian marble look vitrified tiles. Kam joints aur laser leveling ke saath shandaar fitting.',
      en: 'Mirror-gloss Italian marble look vitrified tiles for living rooms and halls. Installed with minimal grout lines and laser leveling.',
    },
    highlights: {
      hinglish: ['Zero-joint nano polish finish', 'Scratch & stain resistant', '2×4 ft large format'],
      en: ['Minimal-joint nano polish', 'Scratch & stain resistant', '2×4 ft large format'],
    },
  },
  {
    id: 'emerald-3d-bathroom',
    category: 'kitchen-bath',
    categoryLabel: { hinglish: 'Bathroom & Kitchen', en: 'Bathroom & Kitchen' },
    title: 'Emerald 3D Designer Wall Tile',
    titleEn: 'Emerald 3D Satin Wall Tile',
    size: '12×18 in',
    finish: 'Satin Matte',
    rateRange: '₹42 – ₹68 / sq.ft',
    pricePerSqFtMin: 42,
    pricePerSqFtMax: 68,
    fittingPerSqFt: 22,
    recommendedSizeKey: '12x18',
    imageUrl: GENERATED_IMAGES.bathroom3dWall,
    fallbackGradient: 'from-teal-800 via-emerald-700 to-teal-900',
    description: {
      hinglish:
        'Bathroom aur wash-area ko modern look dene ke liye colorful 3D geometric tiles, waterproof adhesive aur epoxy grouting ke saath.',
      en: 'Vibrant 3D geometric ceramic wall tiles fitted with waterproof adhesive and stain-proof epoxy grouting for modern bathrooms.',
    },
    highlights: {
      hinglish: ['Waterproof chemical fitting', 'Anti-fungal epoxy grouting', 'Rich emerald & ivory relief'],
      en: ['Waterproof chemical fixing', 'Anti-fungal epoxy grouting', 'Rich emerald & ivory relief'],
    },
  },
  {
    id: 'black-galaxy-granite',
    category: 'marble-granite',
    categoryLabel: { hinglish: 'Marble & Granite', en: 'Marble & Granite' },
    title: 'Black Galaxy Granite & Kitchen Top',
    titleEn: 'Black Galaxy Granite & Backsplash',
    size: 'Custom Slab',
    finish: 'Mirror Polish',
    rateRange: '₹135 – ₹220 / sq.ft',
    pricePerSqFtMin: 135,
    pricePerSqFtMax: 220,
    fittingPerSqFt: 38,
    recommendedSizeKey: 'slab',
    imageUrl: GENERATED_IMAGES.blackGalaxyGranite,
    fallbackGradient: 'from-stone-900 via-amber-950 to-stone-800',
    description: {
      hinglish:
        'Kitchen platform, sink cutout aur designer backsplash tiles ki exact chamfered edge cutting aur mazboot granite fitting.',
      en: 'Heavy-duty kitchen countertop installation featuring golden-speckled Black Galaxy granite, precision sink cutouts, and colorful dado tiles.',
    },
    highlights: {
      hinglish: ['Double molding & edge polish', 'Heat & knife scratch proof', 'Sink & hob precision cutout'],
      en: ['Double bullnose edge polish', 'Heat & scratch proof', 'Precision sink & hob cutout'],
    },
  },
  {
    id: 'staircase-porch-stone',
    category: 'stairs-porch',
    categoryLabel: { hinglish: 'Stairs & Porch', en: 'Stairs & Porch' },
    title: 'Dual-Tone Granite Stairs & Porch',
    titleEn: 'Granite Staircase & Terracotta Porch',
    size: 'Custom Tread',
    finish: 'Anti-Skid & Bullnose',
    rateRange: '₹75 – ₹145 / sq.ft',
    pricePerSqFtMin: 75,
    pricePerSqFtMax: 145,
    fittingPerSqFt: 32,
    recommendedSizeKey: 'slab',
    imageUrl: GENERATED_IMAGES.staircasePorch,
    fallbackGradient: 'from-orange-800 via-amber-700 to-stone-800',
    description: {
      hinglish:
        'Seediyon par double-color granite step fitting aur porch/parking ke liye colorful anti-skid sandstone & terracotta tiles.',
      en: 'Dual-tone granite stair treads with anti-slip grooves paired with weatherproof terracotta geometric porch flooring.',
    },
    highlights: {
      hinglish: ['Anti-slip step grooves', 'Heavy-duty parking tiles', 'Weather & sun resistant'],
      en: ['Anti-slip step grooves', 'Heavy-load porch tiles', 'Weather & fade resistant'],
    },
  },
  {
    id: 'italian-living-fitting',
    category: 'marble-granite',
    categoryLabel: { hinglish: 'Marble & Granite', en: 'Marble & Granite' },
    title: 'Italian Vein Marble Floor Fitting',
    titleEn: 'Italian Vein Large-Format Fitting',
    size: '2×4 ft',
    finish: 'Laser Leveled',
    rateRange: '₹95 – ₹180 / sq.ft',
    pricePerSqFtMin: 95,
    pricePerSqFtMax: 180,
    fittingPerSqFt: 28,
    recommendedSizeKey: '2x4',
    imageUrl: GENERATED_IMAGES.heroFitting,
    fallbackGradient: 'from-stone-200 via-amber-100 to-stone-300',
    description: {
      hinglish:
        'Bade hall aur duplex ghar ke liye laser level aur leveling clips ke saath bilkul flat marble/slab fitting — koi hollow awaaz nahi.',
      en: 'Large-format marble and slab flooring installed using laser leveling and spacer clips for an ultra-flat, zero-hollow finish.',
    },
    highlights: {
      hinglish: ['Laser level & clip spacing', '100% solid mortar bed', 'Book-match vein alignment'],
      en: ['Laser level & clip spacing', 'Zero-hollow solid bed', 'Book-match vein alignment'],
    },
  },
  {
    id: 'vitrified-hall-heavy',
    category: 'floor',
    categoryLabel: { hinglish: 'Floor Tiles', en: 'Floor Tiles' },
    title: 'Double-Charge Vitrified Floor',
    titleEn: 'Double-Charge Heavy Vitrified Floor',
    size: '2×2 ft',
    finish: 'Satin & Gloss',
    rateRange: '₹38 – ₹62 / sq.ft',
    pricePerSqFtMin: 38,
    pricePerSqFtMax: 62,
    fittingPerSqFt: 18,
    recommendedSizeKey: '2x2',
    imageUrl: GENERATED_IMAGES.craftTeam,
    fallbackGradient: 'from-stone-700 via-stone-600 to-amber-900',
    description: {
      hinglish:
        'Bedroom, shop aur poore ghar ke liye budget-friendly aur tikau double-charge tiles — wet diamond cutter se safai ke saath fitting.',
      en: 'Durable, value-packed double-charge vitrified flooring for bedrooms and commercial spaces, cut cleanly with wet diamond blades.',
    },
    highlights: {
      hinglish: ['Budget friendly & long life', 'Wet diamond machine cutting', 'Skirting & border included'],
      en: ['High durability & value', 'Wet diamond precision cuts', 'Clean wall skirting finish'],
    },
  },
];

export const STONE_SWATCHES: StoneSwatch[] = [
  {
    id: 'sw-royal-ivory',
    name: 'Carrara Gold Vein',
    origin: 'Morbi Premium',
    finish: 'High Glossy',
    hexPrimary: '#F5F2EB',
    hexVeins: '#C88A1E',
    category: 'floor',
  },
  {
    id: 'sw-emerald-glaze',
    name: 'Peacock Emerald 3D',
    origin: 'Ceramic Relief',
    finish: 'Satin Matte',
    hexPrimary: '#0F766E',
    hexVeins: '#5EEAD4',
    category: 'kitchen-bath',
  },
  {
    id: 'sw-terracotta-kiln',
    name: 'Jaipur Terracotta',
    origin: 'Porch & Elevation',
    finish: 'Anti-Skid',
    hexPrimary: '#C2410C',
    hexVeins: '#FDBA74',
    category: 'stairs-porch',
  },
  {
    id: 'sw-black-galaxy',
    name: 'Black Galaxy Star',
    origin: 'Ongole Granite',
    finish: 'Mirror Polish',
    hexPrimary: '#1C1917',
    hexVeins: '#D4AF37',
    category: 'marble-granite',
  },
  {
    id: 'sw-sapphire-moroccan',
    name: 'Moroccan Cobalt Decor',
    origin: 'Kitchen Dado',
    finish: 'Glazed Gloss',
    hexPrimary: '#1D4ED8',
    hexVeins: '#F59E0B',
    category: 'kitchen-bath',
  },
  {
    id: 'sw-sandstone-gold',
    name: 'Gwalior Golden Mist',
    origin: 'Stairs & Verandah',
    finish: 'Honed Grip',
    hexPrimary: '#B45309',
    hexVeins: '#FDE68A',
    category: 'stairs-porch',
  },
];

export const TILE_SIZE_SPECS: Record<TileSizeKey, TileSizeSpec> = {
  '2x4': {
    key: '2x4',
    label: { hinglish: '2×4 Feet (Floor / Hall)', en: '2×4 Feet (Large Floor)' },
    coveragePerBoxSqFt: 16,
    unitLabel: { hinglish: 'Boxes (2 tiles/box)', en: 'Boxes (2 tiles/box)' },
    materialRateMin: 48,
    materialRateMax: 85,
    fittingRateMin: 18,
    fittingRateMax: 24,
  },
  '2x2': {
    key: '2x2',
    label: { hinglish: '2×2 Feet (Bedroom / Shop)', en: '2×2 Feet (Standard Floor)' },
    coveragePerBoxSqFt: 16,
    unitLabel: { hinglish: 'Boxes (4 tiles/box)', en: 'Boxes (4 tiles/box)' },
    materialRateMin: 35,
    materialRateMax: 60,
    fittingRateMin: 15,
    fittingRateMax: 20,
  },
  '12x18': {
    key: '12x18',
    label: { hinglish: '12×18 Inch (Kitchen / Bath Wall)', en: '12×18 Inch (Wall Tiles)' },
    coveragePerBoxSqFt: 9,
    unitLabel: { hinglish: 'Boxes (6 tiles/box)', en: 'Boxes (6 tiles/box)' },
    materialRateMin: 38,
    materialRateMax: 68,
    fittingRateMin: 20,
    fittingRateMax: 26,
  },
  slab: {
    key: 'slab',
    label: { hinglish: 'Marble / Granite Slab', en: 'Natural Marble / Granite' },
    coveragePerBoxSqFt: 25,
    unitLabel: { hinglish: 'Slabs (~25 sq.ft/slab)', en: 'Slabs (~25 sq.ft/slab)' },
    materialRateMin: 95,
    materialRateMax: 210,
    fittingRateMin: 30,
    fittingRateMax: 45,
  },
};

export const FITTING_STEPS = [
  {
    number: '01',
    title: { hinglish: 'Laser Level & Subfloor Check', en: 'Laser Level & Subfloor Prep' },
    detail: {
      hinglish: 'Kaam shuru karne se pehle poore farsh ka dhalan aur level check kiya jata hai.',
      en: 'Every floor surface is laser-leveled and sloped accurately before the first tile is laid.',
    },
  },
  {
    number: '02',
    title: { hinglish: 'Wet Diamond Machine Cutting', en: 'Wet Diamond Machine Cutting' },
    detail: {
      hinglish: 'Kinaron aur konon par bina chip kiye bilkul seedhi aur safai se machine cutting.',
      en: 'Chip-free mitered edges and precise corner cutouts using wet diamond tile saws.',
    },
  },
  {
    number: '03',
    title: { hinglish: 'Tile Spacers & Solid Mortar', en: 'Leveling Clips & Solid Bed' },
    detail: {
      hinglish: 'Clips aur full adhesive/cement bed se fitting — chalne par kabhi khokhli awaaz nahi.',
      en: 'Full notched-trowel mortar coverage and clip spacers so tiles never sound hollow.',
    },
  },
  {
    number: '04',
    title: { hinglish: 'Waterproof Epoxy Grouting', en: 'Waterproof Epoxy Grouting' },
    detail: {
      hinglish: 'Bathroom aur kitchen mein color-matched stain-proof epoxy se joints ki sealing.',
      en: 'Color-matched, stain-proof epoxy grouting that protects wet zones from seepage.',
    },
  },
];

export const CLIENT_STORIES = [
  {
    name: 'Rajesh Suryavanshi',
    locality: 'Parasia Road, Chhindwara',
    project: '1,450 sq.ft 2×4 Italian Floor Fitting',
    quote: {
      hinglish:
        'Pehle purane ghar mein tiles ukhdne ki dikkat thi. Harish ji ki team ne laser level aur clips se 6 din mein poora hall aur 3 room bilkul mirror jaisa fit kar diya.',
      en: 'Our old floor had uneven joints. Harish and his mistri team completed our hall and three bedrooms in 6 days with flawless mirror alignment.',
    },
  },
  {
    name: 'Sunita & Vivek Verma',
    locality: 'Pataleshwar Colony, Chhindwara',
    project: 'Black Galaxy Kitchen + 2 Bathrooms',
    quote: {
      hinglish:
        'Kitchen platform ke sink cutout aur 3D bathroom wall tiles ki safai dekhkar sab mehmaan poochte hain kaam kisne kiya. Rate bhi bilkul sahi tha.',
      en: 'The sink cutout on our Black Galaxy kitchen top and 3D bathroom tiles look showroom-grade, and their pricing stayed transparent from day one.',
    },
  },
  {
    name: 'Anil Deshmukh',
    locality: 'Nagpur Road, Chhindwara',
    project: 'Duplex Granite Stairs & Porch Tiles',
    quote: {
      hinglish:
        'Dual-tone granite seediyan aur anti-skid porch tiles material + fitting dono ek hi jagah se mil gaya, alag-alag mistri dhoondhna nahi pada.',
      en: 'Getting both the granite stair slabs and skilled installation from one local hub saved us weeks of coordination.',
    },
  },
];

export const CHHINDWARA_LOCALITIES = [
  'Pataleshwar',
  'Parasia Road',
  'Nagpur Road',
  'Chhota Talab / Civil Lines',
  'Gulabra',
  'Khajri Road',
];
