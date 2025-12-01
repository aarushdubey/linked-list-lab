import React, { useState } from 'react';
import { Layout, List, Music, Database, Activity, FileText } from 'lucide-react';
import { VisualizerPage } from './pages/VisualizerPage';
import { LRUCacheApp } from './apps/LRUCacheApp';
import { PlaylistApp } from './apps/PlaylistApp';
import { BenchmarkApp } from './apps/BenchmarkApp';

function App() {
  const [activeTab, setActiveTab] = useState('visualizer');

  const renderContent = () => {
    switch (activeTab) {
      case 'visualizer': return <VisualizerPage />;
      case 'lru': return <LRUCacheApp />;
      case 'playlist': return <PlaylistApp />;
      case 'benchmark': return <BenchmarkApp />;
      default: return <VisualizerPage />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
            <Layout className="w-6 h-6" />
            Linked List Lab
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem icon={<List size={20} />} label="Visualizer" active={activeTab === 'visualizer'} onClick={() => setActiveTab('visualizer')} />
          <SidebarItem icon={<Database size={20} />} label="LRU Cache" active={activeTab === 'lru'} onClick={() => setActiveTab('lru')} />
          <SidebarItem icon={<Music size={20} />} label="Playlist" active={activeTab === 'playlist'} onClick={() => setActiveTab('playlist')} />
          <SidebarItem icon={<Activity size={20} />} label="Performance" active={activeTab === 'benchmark'} onClick={() => setActiveTab('benchmark')} />
        </nav>
        <div className="p-4 border-t border-gray-100 text-xs text-gray-400">
          v1.0.0
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50 p-6">
        {renderContent()}
      </main>
    </div>
  );
}

const SidebarItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-100'
      }`}
  >
    {icon}
    {label}
  </button>
);

export default App;
