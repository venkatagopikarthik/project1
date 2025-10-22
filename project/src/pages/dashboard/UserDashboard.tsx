
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HomeTab from './components/HomeTab';
import SearchTab from './components/SearchTab';
import RemixTab from './components/RemixTab';
import ExploreTab from './components/ExploreTab';
import AccountTab from './components/AccountTab';
import DownloadsTab from './components/DownloadsTab';
import ChatBot from './components/ChatBot';

export default function UserDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [showChatBot, setShowChatBot] = useState(false);

  const handleLogout = () => {
    navigate('/signin');
  };

  const tabs = [
    { id: 'home', label: 'Home', icon: 'ri-home-line' },
    { id: 'search', label: 'Search', icon: 'ri-search-line' },
    { id: 'remix', label: 'AI Remix', icon: 'ri-music-line' },
    { id: 'explore', label: 'Explore', icon: 'ri-compass-line' },
    { id: 'account', label: 'Account', icon: 'ri-user-line' },
    { id: 'downloads', label: 'Downloads', icon: 'ri-download-line' }
  ];

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab />;
      case 'search':
        return <SearchTab onChatBotToggle={() => setShowChatBot(!showChatBot)} />;
      case 'remix':
        return <RemixTab onChatBotToggle={() => setShowChatBot(!showChatBot)} />;
      case 'explore':
        return <ExploreTab />;
      case 'account':
        return <AccountTab onLogout={handleLogout} />;
      case 'downloads':
        return <DownloadsTab />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="fixed top-0 w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white p-4 z-50">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
            VibeSync
          </h1>
          <button 
            onClick={handleLogout}
            className="bg-white/20 px-3 py-1 rounded-full text-sm hover:bg-white/30 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="pt-20 pb-20">
        {renderActiveTab()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 z-50">
        <div className="grid grid-cols-6 h-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center space-y-1 ${
                activeTab === tab.id ? 'text-purple-600' : 'text-gray-500'
              }`}
            >
              <i className={`${tab.icon} text-lg`}></i>
              <span className="text-xs">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ChatBot */}
      {(activeTab === 'search' || activeTab === 'remix') && (
        <ChatBot 
          isVisible={showChatBot} 
          onClose={() => setShowChatBot(false)} 
        />
      )}
    </div>
  );
}
