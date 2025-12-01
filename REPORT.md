# Linked List Lab - Project Report

**Author**: Antigravity (AI Agent)
**Date**: December 2025

## Abstract
This project implements a comprehensive Linked List Laboratory, featuring an interactive visualizer for Singly, Doubly, and Circular Linked Lists. It includes real-world application simulators (LRU Cache, Music Playlist) and a benchmarking suite to analyze performance. The system is built using React, ensuring a responsive and modern user experience.

## 1. Introduction
Linked lists are fundamental data structures used in various applications, from memory management to navigation systems. Understanding their internal pointer manipulations is crucial for computer science students. This project aims to bridge the gap between theory and practice by providing a visual, interactive platform.

## 2. Theory & Implementation

### 2.1 Singly Linked List (SLL)
- **Structure**: Each node contains data and a `next` pointer.
- **Operations**: Insertion O(1) at head, O(N) at tail (without tail pointer). Deletion O(1) at head.
- **Implementation**: `SinglyLinkedList.js` uses generator functions to yield animation steps for every pointer change.

### 2.2 Doubly Linked List (DLL)
- **Structure**: Nodes have `next` and `prev` pointers.
- **Advantages**: Bidirectional traversal, easier deletion of a known node O(1).
- **Implementation**: `DoublyLinkedList.js` handles both forward and backward links during updates.

### 2.3 Circular Linked List (CLL)
- **Structure**: The last node points back to the head.
- **Use Case**: Round-robin scheduling, Playlists.
- **Implementation**: `CircularLinkedList.js` ensures the cycle is maintained.

## 3. Visualization Engine
The visualization is powered by **Framer Motion**.
- **Nodes**: Represented as React components with layout animations.
- **Pointers**: SVG arrows that dynamically adjust.
- **Control Flow**: A custom animation loop consumes "steps" yielded by the algorithm generators, updating the state (snapshot) at a user-defined speed.

## 4. Real-World Applications

### 4.1 LRU Cache Simulator
- **Concept**: Least Recently Used eviction policy.
- **Data Structure**: HashMap (for O(1) access) + Doubly Linked List (for O(1) updates to order).
- **Demo**: Visualizes `put` and `get` operations, showing nodes moving to the head (most recently used) and tail eviction.

### 4.2 Music Playlist
- **Concept**: Continuous playback loop.
- **Data Structure**: Circular Linked List.
- **Demo**: Allows adding songs and playing next/previous tracks indefinitely.

## 5. Benchmarking Results
We compared operations for N=10,000 elements.
- **Insertion (Head)**: SLL, DLL, and CLL all perform in O(1) time.
- **Search**: All perform in O(N) time.
- **Memory**: DLL consumes more memory due to extra pointers.

## 6. Conclusion
The Linked List Lab successfully demonstrates the mechanics and utility of linked lists. The interactive approach aids learning, while the application simulators provide context. Future work could include more complex variants like Skip Lists or Xor Linked Lists.
