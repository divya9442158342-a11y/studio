import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

export type Category = 'Indian' | 'Arabic' | 'Pakistani' | 'Indo-Arabic' | 'Moroccan';

export interface Pattern {
  id: string;
  name: string;
  category: Category;
  imageId: string;
  image: ImagePlaceholder;
}

const patternData: Omit<Pattern, 'image'>[] = [
  { id: 'p1', name: 'Royal Peacock', category: 'Indian', imageId: 'img1' },
  { id: 'p2', name: 'Classic Paisleys', category: 'Indian', imageId: 'img6' },
  { id: 'p3', name: 'Intricate Mandala', category: 'Indian', imageId: 'img11' },
  { id: 'p4', name: 'Desert Vine', category: 'Arabic', imageId: 'img2' },
  { id: 'p5', name: 'Floral Trail', category: 'Arabic', imageId: 'img7' },
  { id: 'p6', name: 'Leafy Cascade', category: 'Arabic', imageId: 'img12' },
  { id: 'p7', name: 'Bridal Grandeur', category: 'Pakistani', imageId: 'img3' },
  { id: 'p8', name: 'Rose Mesh', category: 'Pakistani', imageId: 'img8' },
  { id: 'p9', name: 'Delicate Lace', category: 'Pakistani', imageId: 'img13' },
  { id: 'p10', name: 'Bold Fusion', category: 'Indo-Arabic', imageId: 'img4' },
  { id: 'p11', name: 'Shaded Blooms', category: 'Indo-Arabic', imageId: 'img9' },
  { id: 'p12', name: 'Modern Negative Space', category: 'Indo-Arabic', imageId: 'img14' },
  { id: 'p13', name: 'Geometric Grid', category: 'Moroccan', imageId: 'img5' },
  { id: 'p14', name: 'Symbolic Diamond', category: 'Moroccan', imageId: 'img10' },
  { id: 'p15', name: 'Tribal Footwork', category: 'Moroccan', imageId: 'img15' },
];

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

export const patterns: Pattern[] = patternData.map(p => ({
  ...p,
  image: imageMap.get(p.imageId)!,
}));

export const categories = [...new Set(patterns.map(p => p.category))];
