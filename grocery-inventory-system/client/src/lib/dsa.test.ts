import { describe, it, expect, beforeEach } from 'vitest';
import { LinkedList, Queue, bubbleSort, selectionSort, linearSearch, binarySearch } from './dsa';
import { GroceryItem } from '../types';

describe('DSA Implementations', () => {
  describe('LinkedList (Deleted History)', () => {
    let list: LinkedList<number>;

    beforeEach(() => {
      list = new LinkedList<number>();
    });

    it('should prepend items correctly (O(1))', () => {
      list.prepend(1);
      list.prepend(2);
      list.prepend(3);
      expect(list.toArray()).toEqual([3, 2, 1]);
      expect(list.size).toBe(3);
    });
  });

  describe('Queue (Restock Queue)', () => {
    let queue: Queue<number>;

    beforeEach(() => {
      queue = new Queue<number>();
    });

    it('should enqueue and dequeue in FIFO order', () => {
      queue.enqueue(1);
      queue.enqueue(2);
      queue.enqueue(3);
      
      expect(queue.dequeue()).toBe(1);
      expect(queue.dequeue()).toBe(2);
      expect(queue.peek()).toBe(3);
      expect(queue.size()).toBe(1);
    });
  });

  describe('Sorting Algorithms', () => {
    const items: GroceryItem[] = [
      { id: '1', name: 'C', quantity: 10, price: 5, category: 'A', unit: 'pcs', threshold: 5, lastUpdated: '' },
      { id: '2', name: 'A', quantity: 5, price: 10, category: 'A', unit: 'pcs', threshold: 5, lastUpdated: '' },
      { id: '3', name: 'B', quantity: 15, price: 2, category: 'A', unit: 'pcs', threshold: 5, lastUpdated: '' },
    ];

    it('should sort by name asc using Bubble Sort', () => {
      const sorted = bubbleSort(items, 'name', 'asc');
      expect(sorted.map(i => i.name)).toEqual(['A', 'B', 'C']);
    });

    it('should sort by quantity desc using Selection Sort', () => {
      const sorted = selectionSort(items, 'quantity', 'desc');
      expect(sorted.map(i => i.quantity)).toEqual([15, 10, 5]);
    });
  });

  describe('Searching Algorithms', () => {
    const items: GroceryItem[] = [
      { id: '1', name: 'Apple', quantity: 10, price: 5, category: 'Fruit', unit: 'pcs', threshold: 5, lastUpdated: '' },
      { id: '2', name: 'Banana', quantity: 5, price: 10, category: 'Fruit', unit: 'pcs', threshold: 5, lastUpdated: '' },
      { id: '3', name: 'Carrot', quantity: 15, price: 2, category: 'Veg', unit: 'pcs', threshold: 5, lastUpdated: '' },
    ];

    it('should find items using Linear Search', () => {
      const results = linearSearch(items, 'an');
      // 'Apple' contains 'an' (case insensitive)? No, 'Apple' has 'A' and 'e'. 
      // Wait, 'Apple' does NOT contain 'an'.
      // 'Banana' contains 'an'.
      // 'Carrot' does NOT contain 'an'.
      // 'Fruit' (category) does NOT contain 'an'.
      // 'Veg' (category) does NOT contain 'an'.
      // Ah, 'Orange' would contain 'an'. But we don't have Orange in test data.
      // Let's check 'Apple' -> 'apple'. No 'an'.
      // 'Banana' -> 'banana'. Has 'an'.
      // So result should be 1.
      expect(results.length).toBe(1); 
      expect(results.map(i => i.name)).toContain('Banana');
    });

    it('should find item using Binary Search', () => {
      const result = binarySearch(items, 'Banana');
      expect(result).toBeDefined();
      expect(result?.name).toBe('Banana');
    });
  });
});
