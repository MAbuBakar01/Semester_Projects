import { GroceryItem } from '../types';
import { nanoid } from 'nanoid';

export const seedData: GroceryItem[] = [
  {
    id: nanoid(),
    name: 'Organic Bananas',
    category: 'Produce',
    quantity: 12,
    unit: 'pcs',
    price: 0.89,
    threshold: 10,
    lastUpdated: new Date().toISOString()
  },
  {
    id: nanoid(),
    name: 'Whole Milk',
    category: 'Dairy',
    quantity: 3,
    unit: 'l',
    price: 3.49,
    threshold: 5,
    lastUpdated: new Date().toISOString()
  },
  {
    id: nanoid(),
    name: 'Sourdough Bread',
    category: 'Bakery',
    quantity: 4,
    unit: 'pcs',
    price: 5.99,
    threshold: 5,
    lastUpdated: new Date().toISOString()
  },
  {
    id: nanoid(),
    name: 'Chicken Breast',
    category: 'Meat',
    quantity: 8,
    unit: 'kg',
    price: 12.99,
    threshold: 5,
    lastUpdated: new Date().toISOString()
  },
  {
    id: nanoid(),
    name: 'Basmati Rice',
    category: 'Pantry',
    quantity: 2,
    unit: 'kg',
    price: 4.99,
    threshold: 5,
    lastUpdated: new Date().toISOString()
  },
  {
    id: nanoid(),
    name: 'Orange Juice',
    category: 'Beverages',
    quantity: 6,
    unit: 'l',
    price: 4.49,
    threshold: 4,
    lastUpdated: new Date().toISOString()
  },
  {
    id: nanoid(),
    name: 'Paper Towels',
    category: 'Household',
    quantity: 15,
    unit: 'pack',
    price: 18.99,
    threshold: 5,
    lastUpdated: new Date().toISOString()
  }
];
