
import { Flavor } from './types';

export const FLAVORS: Flavor[] = [
  {
    id: '1',
    name: 'Midnight Rose',
    description: 'Dark chocolate infused with organic Bulgarian rose petals and a hint of sea salt.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    color: '#3D1C2A'
  },
  {
    id: '2',
    name: 'Pistachio Dream',
    description: 'Slow-roasted Sicilian pistachios blended with creamy organic milk.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=800&q=80',
    color: '#A7C957'
  },
  {
    id: '3',
    name: 'Honey Lavender',
    description: 'Wildflower honey and culinary lavender from the rolling hills of Provence.',
    category: 'Seasonal',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80',
    color: '#E6E6FA'
  },
  {
    id: '4',
    name: 'Wild Strawberry Sorbet',
    description: 'Fresh hand-picked strawberries at their peak sweetness. 100% plant-based.',
    category: 'Vegan',
    image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?auto=format&fit=crop&w=800&q=80',
    color: '#FF6B6B'
  },
  {
    id: '5',
    name: 'Vanilla Bean Royale',
    description: 'Madagascar bourbon vanilla beans with a rich egg yolk custard base.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80',
    color: '#F9F1DC'
  },
  {
    id: '6',
    name: 'Toasted Coconut',
    description: 'Creamy coconut milk with caramelized coconut flakes for that perfect crunch.',
    category: 'Vegan',
    image: 'https://images.unsplash.com/photo-1505394033343-4fd0c7a21683?auto=format&fit=crop&w=800&q=80',
    color: '#FFFFFF'
  }
];

export const POPULARITY_DATA = [
  { name: 'Midnight Rose', popularity: 85 },
  { name: 'Pistachio Dream', popularity: 72 },
  { name: 'Honey Lavender', popularity: 65 },
  { name: 'Strawberry Sorbet', popularity: 58 },
  { name: 'Vanilla Bean', popularity: 92 },
  { name: 'Toasted Coconut', popularity: 45 },
];
