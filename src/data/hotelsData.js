import heroResortImg from '../assets/hero-resort.jpg';
import hotelPalaceImg from '../assets/hotel-palace.jpg';
import hotelAlpineImg from '../assets/hotel-alpine.jpg';
import hotelUrbanImg from '../assets/hotel-urban.jpg';
import hotelCoastalImg from '../assets/hotel-coastal.jpg';
import hotelLobbyImg from '../assets/hotel-lobby.jpg';

export const HERO_IMAGE = heroResortImg;

export const ALL_AMENITIES = [
  'Wi-Fi',
  'Pool',
  'Restaurant',
  'Parking',
  'Gym',
  'Spa',
  'Airport Shuttle',
];

export const HOTEL_CATEGORIES = ['Luxury', 'Resort', 'Business', 'Budget'];

export const POPULAR_DESTINATIONS = [
  {
    city: 'Udaipur',
    country: 'India',
    tagline: 'Lakeside Palaces & Heritage Luxury',
    staysCount: 42,
    image: hotelPalaceImg,
  },
  {
    city: 'Goa',
    country: 'India',
    tagline: 'Coastal Villas & Sunset Lagoons',
    staysCount: 68,
    image: hotelCoastalImg,
  },
  {
    city: 'Manali',
    country: 'India',
    tagline: 'Alpine Chalets & Pine Peaks',
    staysCount: 31,
    image: hotelAlpineImg,
  },
  {
    city: 'Bengaluru',
    country: 'India',
    tagline: 'Skyline Suites & Executive Hubs',
    staysCount: 54,
    image: hotelUrbanImg,
  },
];

export const HOTELS_DATA = [
  {
    id: 'hotel-1',
    name: 'The Royal Taj Courtyard',
    city: 'Udaipur',
    country: 'India',
    location: 'Udaipur, India',
    address: '14 Pichola Promenade, Lakefront Heritage District, Udaipur 313001',
    coordinates: '24.5764° N, 73.6835° E',
    nearbyLandmarks: [
      'Lake Pichola Jetty (2 min walk)',
      'City Palace Museum (6 min walk)',
      'Maharana Pratap Airport (35 min drive)',
    ],
    category: 'Luxury',
    pricePerNight: 340,
    featured: true,
    description:
      'Set along the tranquil western banks of Lake Pichola, The Royal Taj Courtyard pairs hand-carved Rajasthani sandstone colonnades with serene water courtyards, private butler service, and rooftop fine dining under starlit skies.',
    highlights: [
      'Private lakeside jetty with twilight boat transfers',
      'Heated sandstone courtyard pool & Ayurvedic spa',
      'Complimentary artisan breakfast & high-speed fiber Wi-Fi',
    ],
    amenities: ['Wi-Fi', 'Pool', 'Restaurant', 'Parking', 'Gym', 'Spa', 'Airport Shuttle'],
    images: [hotelPalaceImg, hotelLobbyImg, heroResortImg, hotelUrbanImg],
  },
  {
    id: 'hotel-2',
    name: 'Azure Sands Beach Resort',
    city: 'Goa',
    country: 'India',
    location: 'Goa, India',
    address: '88 Betalbatim Coastline Road, South Goa 403713',
    coordinates: '15.2993° N, 73.9130° E',
    nearbyLandmarks: [
      'Private Betalbatim Beach Access (1 min walk)',
      'Colva Coastal Promenade (10 min drive)',
      'Dabolim International Airport (28 min drive)',
    ],
    category: 'Resort',
    pricePerNight: 245,
    featured: true,
    description:
      'An airy tropical sanctuary framed by coconut palms and turquoise lagoon pools. Designed for unhurried mornings, Azure Sands offers ocean-facing cabanas, fresh coastal grilling, and direct access to quiet golden sands.',
    highlights: [
      'Direct private beachfront & oceanfront infinity pool',
      'Sunset seafood grill & cold-pressed juice bar',
      'Complimentary paddleboarding & wellness yoga deck',
    ],
    amenities: ['Wi-Fi', 'Pool', 'Restaurant', 'Parking', 'Spa', 'Airport Shuttle'],
    images: [hotelCoastalImg, heroResortImg, hotelLobbyImg, hotelPalaceImg],
  },
  {
    id: 'hotel-3',
    name: 'Meridian Sky Towers',
    city: 'Bengaluru',
    country: 'India',
    location: 'Bengaluru, India',
    address: '210 MG Road Financial Concourse, Bengaluru 560001',
    coordinates: '12.9756° N, 77.6066° E',
    nearbyLandmarks: [
      'MG Road Metro Station (3 min walk)',
      'Cubbon Park Botanical Gardens (8 min walk)',
      'Kempegowda International Airport (42 min expressway)',
    ],
    category: 'Business',
    pricePerNight: 185,
    featured: true,
    description:
      'Tailored for modern executives and design-forward travelers, Meridian Sky Towers combines acoustic double-glazed skyline suites with enterprise-grade gigabit connectivity, private boardrooms, and a 24-hour fitness studio.',
    highlights: [
      'Skyline executive club lounge with evening canapés',
      'Ergonomic workstations & dual-ISP gigabit Wi-Fi',
      '24-hour panoramic fitness deck & express laundry',
    ],
    amenities: ['Wi-Fi', 'Restaurant', 'Parking', 'Gym', 'Airport Shuttle'],
    images: [hotelUrbanImg, hotelLobbyImg, heroResortImg, hotelPalaceImg],
  },
  {
    id: 'hotel-4',
    name: 'Cedar Crest Alpine Lodge',
    city: 'Manali',
    country: 'India',
    location: 'Manali, India',
    address: 'Ridgeway Pine Crest, Old Manali Heights, Himachal Pradesh 175131',
    coordinates: '32.2432° N, 77.1892° E',
    nearbyLandmarks: [
      'Hidimba Cedar Forest Trail (7 min walk)',
      'Old Manali Artisan Cafes (5 min drive)',
      'Solang Valley Gondola (22 min drive)',
    ],
    category: 'Resort',
    pricePerNight: 210,
    featured: true,
    description:
      'Cantilevered above snow-dusted cedar slopes, Cedar Crest blends warm Nordic timber interiors with panoramic glass facades, radiant floor heating, and a steaming indoor plunge pool overlooking the Himalayas.',
    highlights: [
      'Floor-to-ceiling mountain views & private fireplace balconies',
      'Heated indoor thermal plunge pool & cedar sauna',
      'Guided alpine sunrise treks & farm-to-table hearth dining',
    ],
    amenities: ['Wi-Fi', 'Pool', 'Restaurant', 'Parking', 'Spa'],
    images: [hotelAlpineImg, hotelLobbyImg, hotelUrbanImg, heroResortImg],
  },
  {
    id: 'hotel-5',
    name: 'Urban Nest Boutique Stay',
    city: 'Jaipur',
    country: 'India',
    location: 'Jaipur, India',
    address: '45 C-Scheme Heritage Lane, Jaipur 302001',
    coordinates: '26.9124° N, 75.7873° E',
    nearbyLandmarks: [
      'Hawa Mahal & Pink City Bazaar (10 min drive)',
      'Central Park Morning Track (4 min walk)',
      'Jaipur Junction Rail Terminal (12 min drive)',
    ],
    category: 'Budget',
    pricePerNight: 78,
    featured: false,
    description:
      'Proof that thoughtful hospitality belongs at every price point. Urban Nest delivers crisp minimalist rooms, locally roasted coffee in the sunlit atrium, and spotless housekeeping right in the heart of C-Scheme.',
    highlights: [
      'High-value boutique rooms with rain showers & blackout blinds',
      '24/7 specialty coffee corner & coworking nook',
      'Walkable neighborhood surrounded by Jaipur’s top cafes',
    ],
    amenities: ['Wi-Fi', 'Restaurant', 'Parking'],
    images: [hotelLobbyImg, hotelUrbanImg, hotelPalaceImg],
  },
  {
    id: 'hotel-6',
    name: 'The Belvedere Marine',
    city: 'Mumbai',
    country: 'India',
    location: 'Mumbai, India',
    address: '9 Marine Drive Seafront, South Mumbai 400020',
    coordinates: '18.9432° N, 72.8235° E',
    nearbyLandmarks: [
      'Marine Drive Seafront Promenade (1 min walk)',
      'Nariman Point Business Hub (5 min walk)',
      'Chhatrapati Shivaji Maharaj Terminus (9 min drive)',
    ],
    category: 'Luxury',
    pricePerNight: 390,
    featured: false,
    description:
      'An iconic Art Deco landmark reimagined for contemporary luxury. Overlooking the sweeping curve of Queen’s Necklace, The Belvedere pairs Italian marble suites with white-glove concierge care and an oceanfront terrace pool.',
    highlights: [
      'Uninterrupted Arabian Sea sunset panoramas',
      'Signature rooftop infinity pool & champagne lounge',
      'Chauffeur airport transfers & private wellness suites',
    ],
    amenities: ['Wi-Fi', 'Pool', 'Restaurant', 'Parking', 'Gym', 'Spa', 'Airport Shuttle'],
    images: [heroResortImg, hotelLobbyImg, hotelUrbanImg, hotelCoastalImg],
  },
  {
    id: 'hotel-7',
    name: 'Backwater Haven Retreat',
    city: 'Kochi',
    country: 'India',
    location: 'Kochi, India',
    address: '17 Vembanad Lagoon Bend, Fort Kochi Outskirts, Kerala 682001',
    coordinates: '9.9312° N, 76.2673° E',
    nearbyLandmarks: [
      'Vembanad Backwater Pier (On-site)',
      'Fort Kochi Heritage Quarter (15 min ferry)',
      'Cochin International Airport (45 min drive)',
    ],
    category: 'Resort',
    pricePerNight: 165,
    featured: false,
    description:
      'Surrounded by calm emerald backwaters and spice gardens, Backwater Haven offers tranquil waterfront villas, dawn canoe excursions, and authentic Kerala coastal hospitality.',
    highlights: [
      'Waterfront veranda suites & infinity lagoon pool',
      'Complimentary morning backwater canoe excursion',
      'Traditional Ayurvedic wellness & spice garden dining',
    ],
    amenities: ['Wi-Fi', 'Pool', 'Restaurant', 'Parking', 'Spa'],
    images: [hotelCoastalImg, hotelPalaceImg, hotelLobbyImg],
  },
  {
    id: 'hotel-8',
    name: 'MetroLink Express Inn',
    city: 'New Delhi',
    country: 'India',
    location: 'New Delhi, India',
    address: '32 Outer Circle, Connaught Place, New Delhi 110001',
    coordinates: '28.6315° N, 77.2167° E',
    nearbyLandmarks: [
      'Rajiv Chowk Metro Hub (2 min walk)',
      'India Gate Lawns (10 min drive)',
      'New Delhi Railway Station (7 min drive)',
    ],
    category: 'Budget',
    pricePerNight: 92,
    featured: false,
    description:
      'Smartly engineered for rapid city transit and reliable comfort. Steps from Delhi’s central metro hub, MetroLink offers sound-insulated rooms, a 24-hour gym corner, and effortless express check-in.',
    highlights: [
      '2-minute walk to central Delhi Metro interchange',
      'Contactless digital check-in & spotless modern baths',
      'Healthy grab-and-go breakfast & 24-hour fitness corner',
    ],
    amenities: ['Wi-Fi', 'Gym', 'Parking', 'Airport Shuttle'],
    images: [hotelUrbanImg, hotelLobbyImg, hotelAlpineImg],
  },
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Dr. Meera Iyer',
    role: 'Academic Researcher & Frequent Traveler',
    quote:
      'Unlike sites that bury flaws inside one generic star number, SmartStay’s category breakdown immediately showed me which hotels excel at cleanliness and quiet workspaces.',
    stay: 'Stayed at Meridian Sky Towers',
    avatar: 'MI',
  },
  {
    id: 'test-2',
    name: 'Rohan Malhotra',
    role: 'Product Architect, Mumbai',
    quote:
      'Seeing the weighted SmartScore alongside positive vs. negative sentiment splits saved me hours of reading hundreds of repetitive reviews.',
    stay: 'Stayed at The Royal Taj Courtyard',
    avatar: 'RM',
  },
  {
    id: 'test-3',
    name: 'Nandini & Dev Kapoor',
    role: 'Weekend Resort Explorers',
    quote:
      'Writing a review takes less than a minute, and watching our category scores immediately update the hotel’s SmartScore makes the platform feel genuinely alive.',
    stay: 'Stayed at Azure Sands Beach Resort',
    avatar: 'NK',
  },
];
