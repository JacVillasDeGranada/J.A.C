import { Villa, EstateLot, Amenity, Currency } from '../types';

export const VILLAS_DATA: Villa[] = [
  {
    id: 'villa-alhambra',
    name: 'Villa Alhambra',
    subtitle: 'Grand Andalusian Mansion',
    tagline: 'Unrivaled views of the Alhambra valley with private infinity edge swimming pool.',
    status: 'available',
    priceEUR: 2850000,
    bedrooms: 5,
    bathrooms: 6,
    builtSqM: 520,
    plotSqM: 1450,
    viewType: 'Alhambra Valley',
    heroImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      EN: 'Villa Alhambra seamlessly merges traditional Moorish archway aesthetics with state-of-the-art contemporary architecture. Perched on the highest ridge of Villas de Granada, this residence features a glass-enclosed wine bodega, solar micro-grid, double-height ceiling salon, and a private wellness pavilion.',
      ES: 'Villa Alhambra combina sin esfuerzo la estética de arcos moriscos tradicionales con arquitectura contemporánea de vanguardia. Ubicada en la cima más alta de Villas de Granada, esta residencia cuenta con una bodega de vinos panorámica, microred solar, salón de doble altura y pabellón de bienestar privado.'
    },
    keyFeatures: {
      EN: [
        'Heated saltwater infinity pool with submerged lounge',
        'Private subterranean wine cellar for 600+ bottles',
        'Master suite with private terrace & outdoor shower',
        'Smart home KNX automation & biometric security',
        'Solar PV system with 15kWh storage batteries'
      ],
      ES: [
        'Piscina infinita climatizada con agua salada y tumbonas sumergidas',
        'Cava de vinos subterránea para más de 600 botellas',
        'Suite principal con terraza privada y ducha al aire libre',
        'Automatización domótica KNX y acceso biométrico',
        'Sistema solar fotovoltaico con baterías de 15kWh'
      ]
    },
    lotNumber: 1,
    elevationMeters: 780,
    yearBuilt: 2025,
    estimatedRentalYieldPercent: 8.4,
  },
  {
    id: 'villa-generalife',
    name: 'Villa Generalife',
    subtitle: 'Courtyard Sanctuary & Botanical Gardens',
    tagline: 'Centering around a private Andalusian courtyard with trickling fountain and citrus trees.',
    status: 'available',
    priceEUR: 2150000,
    bedrooms: 4,
    bathrooms: 4.5,
    builtSqM: 410,
    plotSqM: 1100,
    viewType: 'Olive Gardens',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      EN: 'Inspired by the historic Generalife gardens of Granada, this estate highlights indoor-outdoor fluid living. Natural terra-cotta tile floors, hand-carved oak beams, and floor-to-ceiling pocketing sliding doors framing lush pomegranate and olive groves.',
      ES: 'Inspirada en los históricos jardines del Generalife de Granada, esta villa promueve una vida fluida entre el interior y el exterior. Suelos de terracota natural, vigas de roble talladas a mano y ventanales correderos integrados que enmarcan olivos y granados.'
    },
    keyFeatures: {
      EN: [
        'Central open-air patio with marble fountain',
        'Chef outdoor kitchen with built-in Argentine grill & wood oven',
        'Spa bathroom with natural stone soaking tub',
        'Dual car subterranean garage with EV fast charger'
      ],
      ES: [
        'Patio central a cielo abierto con fuente de mármol',
        'Cocina exterior con parrilla argentina y horno de leña',
        'Baño tipo spa con tina de piedra natural',
        'Garaje subterráneo para 2 vehículos con cargador EV'
      ]
    },
    lotNumber: 3,
    elevationMeters: 740,
    yearBuilt: 2026,
    estimatedRentalYieldPercent: 8.8,
  },
  {
    id: 'villa-sierra-nevada',
    name: 'Villa Sierra Nevada',
    subtitle: 'Modern Mountain Vista Residence',
    tagline: 'Dramatic floor-to-ceiling glass framing snow-capped mountain peaks.',
    status: 'reserved',
    priceEUR: 3200000,
    bedrooms: 6,
    bathrooms: 7,
    builtSqM: 640,
    plotSqM: 1800,
    viewType: 'Sierra Nevada',
    heroImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      EN: 'The crown jewel for design purists. Villa Sierra Nevada commands panoramic south-facing vistas of the Sierra Nevada mountains. Includes a private home theater, indoor heated spa with Finnish sauna, and a self-contained guest apartment.',
      ES: 'La joya de la corona para los amantes del diseño. Villa Sierra Nevada domina vistas panorámicas orientadas al sur hacia la Sierra Nevada. Incluye cine privado en casa, spa de invierno climatizado con sauna finlandesa y apartamento independiente para invitados.'
    },
    keyFeatures: {
      EN: [
        'Indoor heated spa pool + outdoor infinity pool',
        'Private 8-seat Dolby Atmos cinema room',
        'Separate guest wing with private kitchen and access',
        'Architectural floating staircase with bronze railings'
      ],
      ES: [
        'Piscina spa interior climatizada + piscina infinita exterior',
        'Sala de cine privada para 8 personas con Dolby Atmos',
        'Ala de invitados independiente con cocina y entrada propia',
        'Escalera flotante arquitectónica con barandales de bronce'
      ]
    },
    lotNumber: 5,
    elevationMeters: 810,
    yearBuilt: 2025,
    estimatedRentalYieldPercent: 9.1,
  },
  {
    id: 'villa-carmen',
    name: 'Villa Carmen',
    subtitle: 'Boutique Luxury Hideaway',
    tagline: 'Traditional Granada "Carmen" garden estate with intimate luxury details.',
    status: 'available',
    priceEUR: 1680000,
    bedrooms: 3,
    bathrooms: 3.5,
    builtSqM: 320,
    plotSqM: 850,
    viewType: 'Panoramic Sunset',
    heroImage: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      EN: 'Named after the iconic "Carmenes" of Granada, this estate captures romance and secluded privacy. Features a terraced garden with century-old olive trees, private plunge pool, and panoramic roof deck ideal for evening stargazing.',
      ES: 'Bautizada en honor a los icónicos Cármenes de Granada, esta villa evoca romance y privacidad total. Cuenta con jardines en terraza con olivos centenarios, piscina de inmersión privada y terraza mirador panorámica para contemplar las estrellas.'
    },
    keyFeatures: {
      EN: [
        'Roof terrace fire pit with 360° sunset views',
        'Plunge pool with hydromassage jets',
        'Organic olive oil harvesting rights on estate',
        'Gourmet Gaggenau kitchen appliances'
      ],
      ES: [
        'Fogata en la terraza del techo con vistas al atardecer en 360°',
        'Piscina de inmersión con chorros de hidromasaje',
        'Derechos de cosecha de aceite de oliva orgánico en la finca',
        'Electrodomésticos gourmet Gaggenau'
      ]
    },
    lotNumber: 7,
    elevationMeters: 720,
    yearBuilt: 2026,
    estimatedRentalYieldPercent: 8.2,
  },
  {
    id: 'villa-albaicin',
    name: 'Villa Albaicín',
    subtitle: 'Architectural Custom Design Plot',
    tagline: 'Custom turn-key building plot with pre-approved architectural blueprints.',
    status: 'custom_build',
    priceEUR: 1950000,
    bedrooms: 4,
    bathrooms: 5,
    builtSqM: 450,
    plotSqM: 1250,
    viewType: 'Alhambra Valley',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: {
      EN: 'An exclusive opportunity to personalize your layout alongside renowned Andalusian architects. Pre-approved plans allow for up to 500 sq M build with private infinity pool, gym, subterranean garage, and custom interior finishes.',
      ES: 'Una oportunidad exclusiva para personalizar su distribución de la mano de reconocidos arquitectos andaluces. Los planos preaprobados permiten hasta 500 m² construidos con piscina infinita, gimnasio, garaje subterráneo y acabados a medida.'
    },
    keyFeatures: {
      EN: [
        'Full bespoke interior design consultation included',
        '12-month guaranteed construction completion window',
        'Choice of custom marble, natural oak, and lime wash finishes',
        'Passivhaus eco-energy certificate rated A+'
      ],
      ES: [
        'Consulta completa de diseño de interiores personalizada incluida',
        'Garantía de entrega de obra en 12 meses',
        'Elección de mármoles, roble natural y acabados al caldillo de cal',
        'Certificación energética ecológica Passivhaus A+'
      ]
    },
    lotNumber: 9,
    elevationMeters: 760,
    yearBuilt: 2026,
    estimatedRentalYieldPercent: 9.2,
  }
];

export const MASTER_PLAN_LOTS: EstateLot[] = [
  { id: 'lot-1', lotNumber: 1, villaId: 'villa-alhambra', surfaceSqM: 1450, maxBuiltSqM: 550, status: 'available', elevation: 780, orientation: 'South-West', svgCoords: { cx: 210, cy: 160, r: 28 } },
  { id: 'lot-2', lotNumber: 2, surfaceSqM: 1300, maxBuiltSqM: 500, status: 'sold', elevation: 775, orientation: 'South', svgCoords: { cx: 310, cy: 140, r: 26 } },
  { id: 'lot-3', lotNumber: 3, villaId: 'villa-generalife', surfaceSqM: 1100, maxBuiltSqM: 450, status: 'available', elevation: 740, orientation: 'South-East', svgCoords: { cx: 410, cy: 170, r: 25 } },
  { id: 'lot-4', lotNumber: 4, surfaceSqM: 1200, maxBuiltSqM: 480, status: 'sold', elevation: 750, orientation: 'South', svgCoords: { cx: 510, cy: 210, r: 26 } },
  { id: 'lot-5', lotNumber: 5, villaId: 'villa-sierra-nevada', surfaceSqM: 1800, maxBuiltSqM: 700, status: 'reserved', elevation: 810, orientation: 'South-West', svgCoords: { cx: 280, cy: 260, r: 32 } },
  { id: 'lot-6', lotNumber: 6, surfaceSqM: 1350, maxBuiltSqM: 520, status: 'available', elevation: 760, orientation: 'West', svgCoords: { cx: 390, cy: 280, r: 27 } },
  { id: 'lot-7', lotNumber: 7, villaId: 'villa-carmen', surfaceSqM: 850, maxBuiltSqM: 350, status: 'available', elevation: 720, orientation: 'South', svgCoords: { cx: 490, cy: 310, r: 24 } },
  { id: 'lot-8', lotNumber: 8, surfaceSqM: 1500, maxBuiltSqM: 580, status: 'reserved', elevation: 790, orientation: 'South-West', svgCoords: { cx: 600, cy: 260, r: 29 } },
  { id: 'lot-9', lotNumber: 9, villaId: 'villa-albaicin', surfaceSqM: 1250, maxBuiltSqM: 500, status: 'custom_build', elevation: 760, orientation: 'South-East', svgCoords: { cx: 220, cy: 360, r: 26 } },
  { id: 'lot-10', lotNumber: 10, surfaceSqM: 1400, maxBuiltSqM: 540, status: 'available', elevation: 770, orientation: 'South', svgCoords: { cx: 340, cy: 380, r: 28 } },
  { id: 'lot-11', lotNumber: 11, surfaceSqM: 1150, maxBuiltSqM: 460, status: 'available', elevation: 730, orientation: 'South-West', svgCoords: { cx: 450, cy: 390, r: 25 } },
  { id: 'lot-12', lotNumber: 12, surfaceSqM: 1650, maxBuiltSqM: 620, status: 'available', elevation: 800, orientation: 'South', svgCoords: { cx: 570, cy: 370, r: 30 } }
];

export const AMENITIES_DATA: Amenity[] = [
  {
    id: 'wine-cellar',
    iconName: 'Wine',
    title: {
      EN: 'Estate Vineyard & Private Cellars',
      ES: 'Viñedo de la Finca y Cavas Privadas'
    },
    description: {
      EN: 'Private olive groves and estate organic vineyard producing boutique Granada Tempranillo & Moscatel. Dedicated sommeliers and climate-controlled personal cellars for residents.',
      ES: 'Olivares privados y viñedo orgánico de la finca que produce vinos boutique. Sommeliers dedicados y cavas personales climatizadas para los residentes.'
    },
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'wellness-spa',
    iconName: 'Sparkles',
    title: {
      EN: 'Thermal Spa & Hydrotherapy Center',
      ES: 'Spa Termal y Centro de Hidroterapia'
    },
    description: {
      EN: 'Moorish bath house inspired thermal circuit, steam sauna, cold plunge, massage treatment suites, and outdoor infinity yoga deck looking towards Sierra Nevada.',
      ES: 'Circuito termal inspirado en los baños árabes, sauna de vapor, poza de agua fría, salas de masaje y cubierta de yoga exterior con vistas a Sierra Nevada.'
    },
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'security-concierge',
    iconName: 'ShieldCheck',
    title: {
      EN: '24/7 Gated Security & Private Helipad',
      ES: 'Seguridad 24/7 y Helipuerto Privado'
    },
    description: {
      EN: 'Gated perimeter control, biometric access points, on-site security patrol, dynamic camera surveillance, private helipad for swift transfers to Malaga / Costa del Sol.',
      ES: 'Control de perímetro cerrado, accesos biométricos, patrulla de seguridad, vigilancia inteligente y helipuerto privado para traslados rápidos a Málaga.'
    },
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sports-club',
    iconName: 'Dumbbell',
    title: {
      EN: 'Padel Courts & Technogym Fitness Club',
      ES: 'Pistas de Pádel y Gimnasio Technogym'
    },
    description: {
      EN: 'Panoramic glass padel tennis courts, outdoor fitness zone, Technogym equipment, personal trainers on demand, and private lockers.',
      ES: 'Pistas de pádel de cristal panorámicas, zona de entrenamiento exterior, equipamiento Technogym, entrenadores personales a la carta y taquillas privadas.'
    },
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'
  }
];

export const EXCHANGE_RATES: Record<Currency, { symbol: string; rate: number }> = {
  EUR: { symbol: '€', rate: 1.0 },
  USD: { symbol: '$', rate: 1.09 },
  GBP: { symbol: '£', rate: 0.85 },
  COP: { symbol: '$ COP', rate: 4350 }
};

export function formatPrice(priceEUR: number, currency: Currency): string {
  const info = EXCHANGE_RATES[currency];
  const converted = Math.round(priceEUR * info.rate);

  if (currency === 'COP') {
    return `${info.symbol} ${converted.toLocaleString('es-CO')}`;
  } else if (currency === 'EUR') {
    return `${info.symbol}${converted.toLocaleString('de-DE')}`;
  } else if (currency === 'GBP') {
    return `${info.symbol}${converted.toLocaleString('en-GB')}`;
  } else {
    return `${info.symbol}${converted.toLocaleString('en-US')}`;
  }
}
