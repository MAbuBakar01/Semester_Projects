import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GroceryItem, DeletedItem, SortField, SortOrder } from '../types';
import { LinkedList, Queue, bubbleSort, selectionSort, linearSearch, binarySearch } from '../lib/dsa';
import { seedData } from '../lib/seed';
import { nanoid } from 'nanoid';
import { toast } from 'sonner';

interface InventoryContextType {
  items: GroceryItem[];
  restockQueue: GroceryItem[];
  deletedHistory: DeletedItem[];
  addItem: (item: Omit<GroceryItem, 'id' | 'lastUpdated'>) => void;
  updateItem: (id: string, updates: Partial<GroceryItem>) => void;
  deleteItem: (id: string) => void;
  restockItem: () => void;
  searchItems: (query: string, useBinary?: boolean) => GroceryItem[];
  sortItems: (field: SortField, order: SortOrder, useSelectionSort?: boolean) => void;
  resetSort: () => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

// Initialize DSA structures
const deletedList = new LinkedList<DeletedItem>();
const restockQ = new Queue<GroceryItem>();

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [restockQueue, setRestockQueue] = useState<GroceryItem[]>([]);
  const [deletedHistory, setDeletedHistory] = useState<DeletedItem[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('grocery_items');
    if (savedItems) {
      const parsed = JSON.parse(savedItems);
      setItems(parsed);
      
      // Re-populate queue based on low stock
      restockQ.clear();
      parsed.forEach((item: GroceryItem) => {
        if (item.quantity < item.threshold) {
          restockQ.enqueue(item);
        }
      });
      setRestockQueue(restockQ.toArray());
    } else {
      // Use seed data if no local storage
      setItems(seedData);
      seedData.forEach((item: GroceryItem) => {
        if (item.quantity < item.threshold) {
          restockQ.enqueue(item);
        }
      });
      setRestockQueue(restockQ.toArray());
    }

    const savedHistory = localStorage.getItem('deleted_history');
    if (savedHistory) {
      const parsed = JSON.parse(savedHistory);
      // Re-populate linked list
      // Note: We're just setting state for UI, the actual LL object would need 
      // to be rebuilt if we were persisting the LL structure itself, 
      // but for this demo we just sync the array representation.
      parsed.forEach((item: DeletedItem) => deletedList.prepend(item));
      setDeletedHistory(parsed);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('grocery_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('deleted_history', JSON.stringify(deletedHistory));
  }, [deletedHistory]);

  const addItem = (newItem: Omit<GroceryItem, 'id' | 'lastUpdated'>) => {
    const item: GroceryItem = {
      ...newItem,
      id: nanoid(),
      lastUpdated: new Date().toISOString(),
    };

    setItems(prev => [...prev, item]);
    
    if (item.quantity < item.threshold) {
      restockQ.enqueue(item);
      setRestockQueue(restockQ.toArray());
      toast.warning(`Low stock alert: ${item.name} added to restock queue`);
    } else {
      toast.success(`${item.name} added to inventory`);
    }
  };

  const updateItem = (id: string, updates: Partial<GroceryItem>) => {
    setItems(prev => {
      const newItems = prev.map(item => {
        if (item.id === id) {
          const updated = { ...item, ...updates, lastUpdated: new Date().toISOString() };
          
          // Check restock queue logic
          const wasLow = item.quantity < item.threshold;
          const isLow = updated.quantity < updated.threshold;
          
          // If it became low stock, add to queue
          if (!wasLow && isLow) {
            // Check if already in queue to avoid duplicates (simple check for this demo)
            const inQueue = restockQ.toArray().find(i => i.id === id);
            if (!inQueue) {
              restockQ.enqueue(updated);
              setRestockQueue(restockQ.toArray());
              toast.warning(`Low stock alert: ${updated.name}`);
            }
          }
          
          // If it was restocked (no longer low), we handle that in restockItem usually,
          // but if manually updated, we might want to remove from queue.
          // For this specific requirement, we'll stick to the "Restock" action dequeuing.
          
          return updated;
        }
        return item;
      });
      return newItems;
    });
  };

  const deleteItem = (id: string) => {
    const itemToDelete = items.find(i => i.id === id);
    if (itemToDelete) {
      const deletedItem: DeletedItem = { ...itemToDelete, deletedAt: new Date().toISOString() };
      
      // Add to Linked List
      deletedList.prepend(deletedItem);
      setDeletedHistory(deletedList.toArray());
      
      // Remove from Array
      setItems(prev => prev.filter(i => i.id !== id));
      toast.info(`${itemToDelete.name} moved to deleted history`);
    }
  };

  const restockItem = () => {
    if (restockQ.isEmpty()) {
      toast.info("Restock queue is empty");
      return;
    }

    const itemToRestock = restockQ.dequeue();
    setRestockQueue(restockQ.toArray());

    if (itemToRestock) {
      // Find current item in main array to get latest state
      const currentItem = items.find(i => i.id === itemToRestock.id);
      if (currentItem) {
        // Restock logic: add 10 to quantity (or restore to threshold + buffer)
        const newQuantity = currentItem.quantity + 10;
        updateItem(currentItem.id, { quantity: newQuantity });
        toast.success(`Restocked ${currentItem.name}. New quantity: ${newQuantity}`);
      }
    }
  };

  const searchItems = (query: string, useBinary: boolean = false) => {
    if (!query) return items;
    
    if (useBinary) {
      // Binary search is for exact matches on sorted arrays
      // For this demo, we'll sort by name first then search
      const result = binarySearch(items, query);
      return result ? [result] : [];
    } else {
      return linearSearch(items, query);
    }
  };

  const sortItems = (field: SortField, order: SortOrder, useSelectionSort: boolean = false) => {
    let sorted: GroceryItem[];
    if (useSelectionSort) {
      sorted = selectionSort(items, field, order);
    } else {
      sorted = bubbleSort(items, field, order);
    }
    setItems(sorted);
    toast.success(`Sorted by ${field} (${order}) using ${useSelectionSort ? 'Selection' : 'Bubble'} Sort`);
  };

  const resetSort = () => {
    // In a real app we might have an original order index, 
    // here we just reload from local storage or keep current state
    // For this demo, let's just sort by name asc as default
    sortItems('name', 'asc');
  };

  return (
    <InventoryContext.Provider value={{
      items,
      restockQueue,
      deletedHistory,
      addItem,
      updateItem,
      deleteItem,
      restockItem,
      searchItems,
      sortItems,
      resetSort
    }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
