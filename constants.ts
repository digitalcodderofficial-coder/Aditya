import { LabelStyle } from './types';

export const FONTS = [
  { name: 'Playfair Display', family: "'Playfair Display', serif" },
  { name: 'Cinzel Decorative', family: "'Cinzel', serif" },
  { name: 'Montserrat Bold', family: "'Montserrat', sans-serif" },
  { name: 'Cormorant Garamond', family: "'Cormorant Garamond', serif" },
  { name: 'Abril Fatface', family: "'Abril Fatface', serif" },
  { name: 'Righteous', family: "'Righteous', cursive" },
  { name: 'Dancing Script', family: "'Dancing Script', cursive" },
  { name: 'Pacifico', family: "'Pacifico', cursive" },
  { name: 'Great Vibes', family: "'Great Vibes', cursive" },
  { name: 'Lobster', family: "'Lobster', cursive" },
  { name: 'Unifraktur', family: "'UnifrakturMaguntia', cursive" },
  { name: 'Alex Brush', family: "'Alex Brush', cursive" },
  { name: 'Sacramento', family: "'Sacramento', cursive" },
  { name: 'Pinyon Script', family: "'Pinyon Script', cursive" },
  { name: 'Allura', family: "'Allura', cursive" },
  { name: 'Tangerine', family: "'Tangerine', cursive" },
  { name: 'Parisienne', family: "'Parisienne', cursive" },
  { name: 'Cookie', family: "'Cookie', cursive" },
  { name: 'Rochester', family: "'Rochester', cursive" },
  { name: 'Satisfy', family: "'Satisfy', cursive" },
  { name: 'Courgette', family: "'Courgette', cursive" },
  { name: 'Kaushan Script', family: "'Kaushan Script', cursive" },
  { name: 'Damion', family: "'Damion', cursive" },
  { name: 'Yellowtail', family: "'Yellowtail', cursive" },
  { name: 'Grand Hotel', family: "'Grand Hotel', cursive" },
  { name: 'Oleo Script', family: "'Oleo Script', cursive" },
  { name: 'Italianno', family: "'Italianno', cursive" },
  { name: 'Rouge Script', family: "'Rouge Script', cursive" },
  { name: 'Arizonia', family: "'Arizonia', cursive" },
  { name: 'Mrs Saint Delafield', family: "'Mrs Saint Delafield', cursive" },
  { name: 'Jim Nightshade', family: "'Jim Nightshade', cursive" },
  { name: 'Homemade Apple', family: "'Homemade Apple', cursive" },
  { name: 'Calligraffitti', family: "'Calligraffitti', cursive" },
  { name: 'Bad Script', family: "'Bad Script', cursive" },
  { name: 'Marck Script', family: "'Marck Script', cursive" }
];

export const STYLES: LabelStyle[] = [
  {
    id: 'manish-classic',
    name: 'Classic Wedding (Red/Green)',
    primaryColor: '#B71C1C',
    secondaryColor: '#1B5E20',
    fontFamily: "'Playfair Display', serif",
    accentFont: "'Dancing Script', cursive",
    borderColor: '#B71C1C'
  },
  {
    id: 'royal-gold',
    name: 'Royal Gold (Maroon/Gold)',
    primaryColor: '#4A0E0E',
    secondaryColor: '#C5A059',
    fontFamily: "'Cinzel', serif",
    accentFont: "'Great Vibes', cursive",
    borderColor: '#C5A059'
  },
  {
    id: 'mehendi-vibe',
    name: 'Mehendi Glow (Emerald/Pink)',
    primaryColor: '#004D40',
    secondaryColor: '#D81B60',
    fontFamily: "'Cormorant Garamond', serif",
    accentFont: "'Pacifico', cursive",
    borderColor: '#004D40'
  },
  {
    id: 'sangeet-blue',
    name: 'Sangeet Night (Indigo/Silver)',
    primaryColor: '#1A237E',
    secondaryColor: '#90A4AE',
    fontFamily: "'Montserrat', sans-serif",
    accentFont: "'Dancing Script', cursive",
    borderColor: '#1A237E'
  },
  {
    id: 'haldi-bright',
    name: 'Haldi Special (Saffron/Green)',
    primaryColor: '#E65100',
    secondaryColor: '#2E7D32',
    fontFamily: "'Abril Fatface', serif",
    accentFont: "'Great Vibes', cursive",
    borderColor: '#E65100'
  },
  {
    id: 'vintage-rose',
    name: 'Vintage Rose (Pink/Grey)',
    primaryColor: '#AD1457',
    secondaryColor: '#546E7A',
    fontFamily: "'Playfair Display', serif",
    accentFont: "'Pacifico', cursive",
    borderColor: '#AD1457'
  },
  {
    id: 'midnight-luxury',
    name: 'Midnight Pro (Black/Gold)',
    primaryColor: '#121212',
    secondaryColor: '#D4AF37',
    fontFamily: "'Cinzel', serif",
    accentFont: "'Great Vibes', cursive",
    borderColor: '#D4AF37'
  },
  {
    id: 'lotus-petal',
    name: 'Lotus Petal (Deep Pink/Gold)',
    primaryColor: '#C2185B',
    secondaryColor: '#FFD700',
    fontFamily: "'Playfair Display', serif",
    accentFont: "'Sacramento', cursive",
    borderColor: '#C2185B'
  },
  {
    id: 'peacock-pride',
    name: 'Peacock Pride (Teal/Antique)',
    primaryColor: '#00695C',
    secondaryColor: '#B8860B',
    fontFamily: "'Cinzel', serif",
    accentFont: "'Alex Brush', cursive",
    borderColor: '#00695C'
  },
  {
    id: 'lavender-dream',
    name: 'Lavender Dream (Violet/Deep Purple)',
    primaryColor: '#7B1FA2',
    secondaryColor: '#4A148C',
    fontFamily: "'Montserrat', sans-serif",
    accentFont: "'Pinyon Script', cursive",
    borderColor: '#7B1FA2'
  },
  {
    id: 'champagne-night',
    name: 'Champagne Night (Ivory/Black)',
    primaryColor: '#1A1A1A',
    secondaryColor: '#F5F5DC',
    fontFamily: "'Cormorant Garamond', serif",
    accentFont: "'Great Vibes', cursive",
    borderColor: '#1A1A1A'
  },
  {
    id: 'terracotta-soul',
    name: 'Terracotta Soul (Rust/Cream)',
    primaryColor: '#BF360C',
    secondaryColor: '#FFF8E1',
    fontFamily: "'Abril Fatface', serif",
    accentFont: "'Cookie', cursive",
    borderColor: '#BF360C'
  },
  {
    id: 'sunshine-joy',
    name: 'Sunshine Joy (Yellow/Orange)',
    primaryColor: '#F57F17',
    secondaryColor: '#FF6F00',
    fontFamily: "'Righteous', cursive",
    accentFont: "'Grand Hotel', cursive",
    borderColor: '#F57F17'
  },
  {
    id: 'forest-spirit',
    name: 'Forest Spirit (Dark Green/White)',
    primaryColor: '#1B5E20',
    secondaryColor: '#FAFAFA',
    fontFamily: "'Playfair Display', serif",
    accentFont: "'Dancing Script', cursive",
    borderColor: '#1B5E20'
  },
  {
    id: 'royal-violet',
    name: 'Royal Violet (Purple/Silver)',
    primaryColor: '#4A148C',
    secondaryColor: '#B0BEC5',
    fontFamily: "'Cinzel', serif",
    accentFont: "'Allura', cursive",
    borderColor: '#4A148C'
  },
  {
    id: 'ruby-passion',
    name: 'Ruby Passion (Crimson/White)',
    primaryColor: '#D32F2F',
    secondaryColor: '#FFFFFF',
    fontFamily: "'Playfair Display', serif",
    accentFont: "'Sacramento', cursive",
    borderColor: '#D32F2F'
  },
  {
    id: 'mint-breeze',
    name: 'Mint Breeze (Mint/Dark Forest)',
    primaryColor: '#004D40',
    secondaryColor: '#B2DFDB',
    fontFamily: "'Montserrat', sans-serif",
    accentFont: "'Kaushan Script', cursive",
    borderColor: '#004D40'
  },
  {
    id: 'sunset-magic',
    name: 'Sunset Magic (Burnt Orange/Magenta)',
    primaryColor: '#E65100',
    secondaryColor: '#C2185B',
    fontFamily: "'Abril Fatface', serif",
    accentFont: "'Yellowtail', cursive",
    borderColor: '#E65100'
  },
  {
    id: 'plum-royale',
    name: 'Plum Royale (Deep Plum/Silver)',
    primaryColor: '#311B92',
    secondaryColor: '#E0E0E0',
    fontFamily: "'Cinzel', serif",
    accentFont: "'Italianno', cursive",
    borderColor: '#311B92'
  },
  {
    id: 'ivory-grace',
    name: 'Ivory Grace (Cream/Champagne Gold)',
    primaryColor: '#6D4C41',
    secondaryColor: '#D4AF37',
    fontFamily: "'Cormorant Garamond', serif",
    accentFont: "'Pinyon Script', cursive",
    borderColor: '#D4AF37'
  }
];

export const DEFAULT_INPUT = `1) NIKHIL WEDS RAJSHREE -> 16 SET
2) KOMAL WEDS ATUL -> 21 SET
7) श्री मेहंदीपुर बालाजी -> 47 SET
21) PRATEEK WEDS GARIMA -> 5 SET`;