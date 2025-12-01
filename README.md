# Linked List Lab - Interactive Visualizer & Application Analyzer

A comprehensive, interactive simulation of Linked List data structures, featuring step-by-step visualizations, real-world application demos, and performance benchmarking.

## Features

### 1. Interactive Visualizer
- **Supported Variants**: Singly Linked List (SLL), Doubly Linked List (DLL), Circular Linked List (CLL).
- **Operations**: Insert (Head, Tail, Index), Delete (Head, Tail, Index), Search, Reverse.
- **Visuals**: Animated nodes and pointers using Framer Motion.
- **Controls**: Play/Pause, Step-by-step navigation, Speed control.
- **Logs**: Detailed operation logs explaining each step.

### 2. Real-World Applications
- **LRU Cache Simulator**: Visualizes Least Recently Used cache eviction using a Hash Map + Doubly Linked List.
- **Music Playlist Simulator**: Simulates a looping playlist using a Circular Linked List.

### 3. Performance Benchmarking
- Compare SLL, DLL, and CLL performance.
- Visualize time complexity for Insert and Search operations.
- Interactive charts using Recharts.

## Tech Stack
- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure
- \`src/algorithms\`: Core data structure implementations with generator-based animation steps.
- \`src/visualizer\`: Reusable visualization components (Node, Arrow, Canvas).
- \`src/apps\`: Real-world application simulators (LRU, Playlist).
- \`src/pages\`: Main visualizer page logic.
- \`src/ui\`: UI controls and layout.

## Credits
Developed by Antigravity (AI Agent) for Linked List Lab Project.
