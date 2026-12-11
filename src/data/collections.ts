export type CollectionSlug = 'fluting-series' | 'box-profiles' | 'perforated-panels' | 'designer-panels' | 'aluminium-bamboo';
export interface Collection {
  slug: CollectionSlug; name: string; short: string; tagline: string; description: string;
  page: number; material: string; specs: Record<string, string>; finishes: string[];
  applications: string[]; image: string; gallery: string[]; drawing: string; note?: string;
}
const standardFinishes = ['Powder Coated', 'Wood Finish', 'Corten Finish'];
export const collections: Collection[] = [
  { slug: 'fluting-series', name: 'Fluting Series', short: 'Rhythm, in every line.',
    tagline: 'Designed to Protect. Engineered to Impress.', page: 4,
    description: 'A continuous rhythm of aluminium. Sculpted profiles bring depth, texture and a considered play of light to the building envelope.',
    material: 'High-grade aluminium alloy 3003 / 5052',
    specs: { Material: 'Aluminium alloy 3003 / 5052', Thickness: '1.2 mm / 1.5 mm / 2.0 mm; custom available', Length: 'Up to 6000 mm; custom lengths available', Profiles: 'See original brochure section drawings' },
    finishes: standardFinishes, applications: ['Facades', 'Ceilings', 'Partitions', 'Interiors'],
    image: '/images/applications/fluting-facade.webp', gallery: ['fluting-wall', 'fluting-interior', 'fluting-ceiling'], drawing: 'fluting-profiles',
    note: '“15 YEARS COATING WARRANTY” — source brochure, page 4. Confirm applicable coating, conditions and project-specific terms with INOX.' },
  { slug: 'box-profiles', name: 'Box Profiles', short: 'Structure meets expression.',
    tagline: 'Strong by Design. Refined by Detail.', page: 5,
    description: 'An architectural vocabulary of square and rectangular hollow profiles. Compose screens, ceilings and facades with precise lines and a refined material finish.',
    material: 'Aluminium alloy 6063 T5',
    specs: { Material: 'Aluminium alloy 6063 T5', Sizes: '25 × 25 / 30 × 50 / 40 × 40 / 50 × 50 / 50 × 75 / 75 × 75 / 100 × 50 / 100 × 100 mm', Thickness: '1.2 mm / 1.5 mm / 2.0 mm; custom available', Length: 'Up to 6000 mm; custom lengths available' },
    finishes: standardFinishes, applications: ['Facades', 'Ceilings', 'Partitions', 'Balconies', 'Fences and gates', 'Sun screens', 'Signage', 'Interiors'],
    image: '/images/applications/box-house.webp', gallery: ['box-facade', 'box-ceiling', 'box-house'], drawing: 'box-profiles' },
  { slug: 'perforated-panels', name: 'Perforated Panels', short: 'An interplay of light.',
    tagline: 'Design Freedom. Functional Performance.', page: 6,
    description: 'Solid and void, carefully composed. Perforated aluminium surfaces shape the relationship between architecture, daylight and the spaces beyond.',
    material: 'Aluminium alloy 1100 / 3003 / 5052',
    specs: { Material: 'Aluminium alloy 1100 / 3003 / 5052', Thickness: '1.2 mm / 1.5 mm / 2.0 mm / 2.5 mm / 3.0 mm', 'Maximum panel size': '1200 × 2400 mm', Patterns: 'Round / Square / Hexagonal / Slit / Linear / Custom' },
    finishes: [...standardFinishes, 'Metallic', 'Matt / Satin'], applications: ['Sun shading', 'Soffits', 'Facade cladding', 'Pergolas', 'Canopies', 'Feature walls', 'Balconies', 'Railings', 'Gates and fencing'],
    image: '/images/applications/perforated-facade.webp', gallery: ['perforated-canopy', 'perforated-screen', 'perforated-facade'], drawing: 'perforated-patterns' },
  { slug: 'designer-panels', name: 'Designer Panels', short: 'Beyond the flat surface.',
    tagline: 'Design Freedom. Functional Performance.', page: 7,
    description: 'Metal becomes a sculptural surface. Parametric and geometric patterns create architectural expression through precision cutting, bending and assembly.',
    material: 'Metallic sheet panel systems',
    specs: { Material: 'Metallic sheet panel systems', 'Design method': 'Parametric and geometric pattern development', Fabrication: 'Precision cutting, bending and assembly', Dimensions: 'Project-specific; confirm with INOX' },
    finishes: standardFinishes, applications: ['Facades', 'Ceilings', 'Partitions', 'Walls', 'Screens', 'Interiors'],
    image: '/images/applications/designer-ceiling.webp', gallery: ['designer-facade', 'designer-detail', 'designer-ceiling'], drawing: 'designer-patterns',
    note: 'The source brochure does not specify panel dimensions or alloy grades for this collection. Request a project-specific technical submission.' },
  { slug: 'aluminium-bamboo', name: 'Aluminium Bamboo', short: 'Nature, reinterpreted.',
    tagline: 'Natural Character. Engineered Performance.', page: 8,
    description: 'The visual character of bamboo, realised in aluminium. Decorative bamboo-look tubes bring an organic rhythm to contemporary ceilings, walls and screens.',
    material: 'Aluminium with bamboo-look decorative surface',
    specs: { Material: 'Aluminium with bamboo-look surface', Construction: 'Aluminium tube with decorative bamboo finish', Diameters: '40 mm / 50 mm', Length: 'Up to 6000 mm' },
    finishes: ['Moso Bamboo', 'Green Bamboo', ...standardFinishes], applications: ['Ceilings', 'Walls', 'Screens', 'Facades', 'Interiors'],
    image: '/images/applications/bamboo-ceiling.webp', gallery: ['bamboo-wall', 'bamboo-interior', 'bamboo-ceiling'], drawing: 'bamboo-profiles',
    note: 'Bamboo-look aluminium, not natural bamboo construction. Moso Bamboo and Green Bamboo are the named decorative finishes on page 8; the specification block also lists Powder Coated, Wood Finish and Corten Finish. Confirm the desired combination with INOX.' },
];
export const boxSizes = ['25 × 25', '30 × 50', '40 × 40', '50 × 50', '50 × 75', '75 × 75', '100 × 50', '100 × 100'];
export const galleryCaptions: Record<string, string> = {
  'fluting-wall': 'Wall application', 'fluting-interior': 'Interior application', 'fluting-ceiling': 'Ceiling application',
  'box-facade': 'Facade application', 'box-ceiling': 'Ceiling application', 'box-house': 'Facade application',
  'perforated-canopy': 'Pergola / canopy application', 'perforated-screen': 'Screen / railing application', 'perforated-facade': 'Facade cladding application',
  'designer-facade': 'Facade application', 'designer-detail': 'Geometric material detail', 'designer-ceiling': 'Ceiling application',
  'bamboo-wall': 'Wall / screen application', 'bamboo-interior': 'Interior ceiling application', 'bamboo-ceiling': 'Ceiling application',
};
export const patterns = ['Round', 'Square', 'Hexagonal', 'Slit', 'Linear', 'Custom'] as const;
export const company = {
  name: 'INOX Decor Pvt. Ltd.', email: 'info@inoxdecor.com', phone: '+91 11 4646 7777',
  address: 'Block B-1, Plot No. -1/2, Main Najafgarh Road, Janak Puri East, New Delhi - 110058 (India)',
};
export function getCollection(slug: string) { return collections.find(c => c.slug === slug); }
