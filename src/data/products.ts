import type { Product } from '../types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Minimal Watch',
    description: 'Sleek minimalist watch with premium materials. Perfect for everyday wear.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    modelPath: undefined,
  },
  {
    id: '2',
    name: 'Wireless Earbuds',
    description: 'High-fidelity sound with noise cancellation. 24-hour battery life.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1598331668826-20cecc596b86?w=400',
    modelPath: undefined,
  },
  {
    id: '3',
    name: 'Designer Sunglasses',
    description: 'UV400 protection with polarized lenses. Lightweight frame.',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    modelPath: undefined,
  },
  {
    id: '4',
    name: 'Leather Backpack',
    description: 'Handcrafted full-grain leather. Laptop compartment and multiple pockets.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    modelPath: undefined,
  },
  {
    id: '5',
    name: 'Smart Speaker',
    description: 'Room-filling sound with voice assistant. Compatible with all major platforms.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=400',
    modelPath: undefined,
  },
  {
    id: '6',
    name: 'Desk Lamp',
    description: 'Adjustable LED desk lamp with touch dimmer. USB charging port.',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    modelPath: undefined,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
