import type { CollectionSlug } from './collections';
export interface Finish { name: string; slug: string; family: string; sourcePage: number; collections: CollectionSlug[] }
const metal: CollectionSlug[] = ['fluting-series', 'box-profiles'];
export const finishes: Finish[] = [
  { name: 'Wooden Oak', slug: 'wooden-oak', family: 'Wood Finish', sourcePage: 4, collections: metal },
  { name: 'Teak Wood', slug: 'teak-wood', family: 'Wood Finish', sourcePage: 4, collections: metal },
  { name: 'Walnut', slug: 'walnut', family: 'Wood Finish', sourcePage: 4, collections: metal },
  { name: 'Coffee Brown', slug: 'coffee-brown', family: 'Powder Coated', sourcePage: 4, collections: metal },
  { name: 'Champagne Gold', slug: 'champagne-gold', family: 'Powder Coated', sourcePage: 4, collections: metal },
  { name: 'Slate Grey', slug: 'slate-grey', family: 'Powder Coated', sourcePage: 4, collections: metal },
  { name: 'Jet Black', slug: 'jet-black', family: 'Powder Coated', sourcePage: 4, collections: metal },
  { name: 'Custom RAL', slug: 'custom-ral', family: 'Powder Coated', sourcePage: 4, collections: metal },
  { name: 'Moso Bamboo', slug: 'moso-bamboo', family: 'Bamboo-look', sourcePage: 8, collections: ['aluminium-bamboo'] },
  { name: 'Green Bamboo', slug: 'green-bamboo', family: 'Bamboo-look', sourcePage: 8, collections: ['aluminium-bamboo'] },
];
