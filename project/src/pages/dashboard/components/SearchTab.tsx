import { useState, useRef } from 'react';
import Input from '../../../components/base/Input';
import Button from '../../../components/base/Button';

interface SearchTabProps {
  onChatBotToggle: () => void;
}

export default function SearchTab({ onChatBotToggle }: SearchTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);

  const mockSongs = [
    { id: 1, title: 'Sunset Dreams', artist: 'Alex Rivera', genre: 'Pop', duration: '3:45', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', cover: 'https://readdy.ai/api/search-image?query=beautiful%20sunset%20music%20album%20cover%2C%20vibrant%20orange%20and%20pink%20colors%2C%20dreamy%20aesthetic%2C%20modern%20design&width=200&height=200' },
    { id: 2, title: 'Midnight Jazz', artist: 'Sarah Chen', genre: 'Jazz', duration: '4:20', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', cover: 'https://readdy.ai/api/search-image?query=jazz%20music%20album%20cover%2C%20midnight%20blue%20colors%2C%20saxophone%20silhouette%2C%20elegant%20design&width=200&height=200' },
    { id: 3, title: 'Electric Vibes', artist: 'DJ Max', genre: 'EDM', duration: '5:15', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', cover: 'https://readdy.ai/api/search-image?query=electronic%20music%20album%20cover%2C%20neon%20colors%2C%20futuristic%20design%2C%20electric%20energy&width=200&height=200' }
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const filtered = mockSongs.filter(song =>
        song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.genre.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  };

  const playSong = (url: string) => {
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.play().catch(err => console.error('Playback error:', err));
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-4">
        Search Music
      </h1>

      <div className="flex space-x-2">
        <Input
          type="text"
          placeholder="Search songs, artists, genres..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1"
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <Button onClick={handleSearch} className="px-6"><i className="ri-search-line"></i></Button>
      </div>

      <div className="text-center">
        <Button onClick={onChatBotToggle} className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full">
          VibeSync 🤖
        </Button>
        <p className="text-sm text-gray-600 mt-2">Get mood-based song recommendations</p>
      </div>

      {/* Song List */}
      {(searchResults.length > 0 ? searchResults : mockSongs).map(song => (
        <div key={song.id} className="flex items-center space-x-4 p-4 border-2 border-black rounded-lg">
          <img src={song.cover} alt={song.title} className="w-16 h-16 rounded-lg object-cover" />
          <div className="flex-1">
            <h3 className="font-bold">{song.title}</h3>
            <p className="text-gray-600">{song.artist}</p>
            <p className="text-sm text-purple-600">{song.genre} • {song.duration}</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => playSong(song.url)}
              className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white"
            >
              <i className="ri-play-fill"></i>
            </button>
          </div>
        </div>
      ))}

      <audio ref={audioRef} controls className="w-full mt-4" />
    </div>
  );
}
