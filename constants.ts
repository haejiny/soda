
import { Flavor, NavItem } from './types';

export const FLAVORS: Flavor[] = [
  {
    id: '01',
    name: 'ELECTRIC CHERRY',
    color: '#FF4141',
    bgColor: 'bg-[#FF4141]',
    description: 'Just the fruit, nothing else. High voltage flavor.',
    image: 'https://picsum.photos/seed/cherry/400/600'
  },
  {
    id: '02',
    name: 'COBALT BERRY',
    color: '#2B4DFF',
    bgColor: 'bg-[#2B4DFF]',
    description: 'No chemicals, just vibes and deep blue sweetness.',
    image: 'https://picsum.photos/seed/berry/400/600'
  },
  {
    id: '03',
    name: 'BUBBLEGUM PINK',
    color: '#FF7EB9',
    bgColor: 'bg-[#FF7EB9]',
    description: 'Powered by plants, not labs. A bit of obsession.',
    image: 'https://picsum.photos/seed/gum/400/600'
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'FLAVORS', href: '#flavors' },
  { label: 'OUR STORY', href: '#about' },
  { label: 'MERCH', href: '#' },
  { label: 'STOCKISTS', href: '#' }
];
