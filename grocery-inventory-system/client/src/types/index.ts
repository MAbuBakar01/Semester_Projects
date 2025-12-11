export interface GroceryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  threshold: number;
  lastUpdated: string;
}

export interface DeletedItem extends GroceryItem {
  deletedAt: string;
}

export type SortField = 'name' | 'quantity' | 'price';
export type SortOrder = 'asc' | 'desc';

export interface InventoryStats {
  totalItems: number;
  totalValue: number;
  lowStockCount: number;
  categories: number;
}
