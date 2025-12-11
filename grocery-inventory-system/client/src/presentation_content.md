# Smart Grocery Inventory System

## Project Overview
A comprehensive inventory management solution designed to streamline grocery tracking, restocking, and analysis. Built with React and modern web technologies, it demonstrates key Data Structures and Algorithms in a practical, user-friendly application.

## Key Features
- **Real-time Inventory Tracking**: Monitor stock levels, prices, and categories instantly.
- **Smart Restocking Queue**: Automated FIFO queue system that detects low stock items (< 5 units) and prioritizes them for replenishment.
- **Deleted History Tracking**: Uses a Linked List data structure to maintain a history of removed items, allowing for audit trails.
- **Advanced Sorting & Search**: Implements Bubble Sort, Selection Sort, Linear Search, and Binary Search for efficient data management.
- **Interactive Dashboard**: Visual analytics providing insights into total value, category distribution, and stock health.

## Technical Architecture
- **Frontend**: React 19 with TypeScript for type safety and component modularity.
- **Styling**: Tailwind CSS 4 with a custom "Bento Box" design system for a modern, clean aesthetic.
- **State Management**: React Context API for global state handling across components.
- **Data Persistence**: LocalStorage integration for data retention across sessions.
- **Testing**: Vitest for unit testing of core DSA implementations.

## Data Structures in Action
1. **Array**: The backbone of the inventory storage, allowing for O(1) access by index.
2. **Queue (FIFO)**: Manages the restocking workflow, ensuring the first items identified as low stock are addressed first.
3. **Linked List**: Efficiently handles the history of deleted items with O(1) insertion at the head.
4. **Sorting Algorithms**: 
   - *Bubble Sort*: Used for general sorting tasks.
   - *Selection Sort*: Applied for specific sorting requirements like price.
5. **Search Algorithms**:
   - *Linear Search*: Flexible search across multiple fields.
   - *Binary Search*: Optimized search for sorted datasets.

## Future Roadmap
- **Backend Integration**: Migration to a Node.js/Express backend with PostgreSQL.
- **User Authentication**: Multi-user support with role-based access control.
- **Barcode Scanning**: Mobile integration for scanning items directly into inventory.
- **AI Analytics**: Predictive restocking based on consumption patterns.
