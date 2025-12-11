import { GroceryItem, DeletedItem } from '../types';

// Node class for Linked List
class ListNode<T> {
  data: T;
  next: ListNode<T> | null;

  constructor(data: T) {
    this.data = data;
    this.next = null;
  }
}

// Linked List for Deleted History
export class LinkedList<T> {
  head: ListNode<T> | null;
  size: number;

  constructor() {
    this.head = null;
    this.size = 0;
  }

  // Add to front (O(1))
  prepend(data: T): void {
    const newNode = new ListNode(data);
    newNode.next = this.head;
    this.head = newNode;
    this.size++;
  }

  // Get all items as array for rendering
  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }
}

// Queue for Restocking (FIFO)
export class Queue<T> {
  private items: T[];

  constructor() {
    this.items = [];
  }

  enqueue(item: T): void {
    this.items.push(item);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  peek(): T | undefined {
    return this.items[0];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }

  toArray(): T[] {
    return [...this.items];
  }
  
  clear(): void {
    this.items = [];
  }
}

// Sorting Algorithms
export const bubbleSort = (arr: GroceryItem[], field: keyof GroceryItem, order: 'asc' | 'desc'): GroceryItem[] => {
  const n = arr.length;
  const sorted = [...arr];
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      const a = sorted[j][field];
      const b = sorted[j + 1][field];
      
      const shouldSwap = order === 'asc' ? a > b : a < b;
      
      if (shouldSwap) {
        [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
      }
    }
  }
  return sorted;
};

export const selectionSort = (arr: GroceryItem[], field: keyof GroceryItem, order: 'asc' | 'desc'): GroceryItem[] => {
  const n = arr.length;
  const sorted = [...arr];
  
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    
    for (let j = i + 1; j < n; j++) {
      const a = sorted[j][field];
      const b = sorted[minIdx][field];
      
      const isBetter = order === 'asc' ? a < b : a > b;
      
      if (isBetter) {
        minIdx = j;
      }
    }
    
    if (minIdx !== i) {
      [sorted[i], sorted[minIdx]] = [sorted[minIdx], sorted[i]];
    }
  }
  return sorted;
};

// Searching Algorithms
export const linearSearch = (arr: GroceryItem[], query: string): GroceryItem[] => {
  const lowerQuery = query.toLowerCase();
  return arr.filter(item => 
    item.name.toLowerCase().includes(lowerQuery) || 
    item.category.toLowerCase().includes(lowerQuery)
  );
};

export const binarySearch = (arr: GroceryItem[], targetName: string): GroceryItem | null => {
  // Binary search requires sorted array
  const sorted = [...arr].sort((a, b) => a.name.localeCompare(b.name));
  let left = 0;
  let right = sorted.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midName = sorted[mid].name.toLowerCase();
    const target = targetName.toLowerCase();
    
    if (midName === target) return sorted[mid];
    if (midName < target) left = mid + 1;
    else right = mid - 1;
  }
  
  return null;
};
