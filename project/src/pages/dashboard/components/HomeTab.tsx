import { useState, useEffect, useRef } from 'react';
import { songsDatabase } from '../../../mocks/songs';
import { currentUser } from '../../../mocks/userData';

const HomeTab = () => {
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const audioRef = useRef<HTMLAudioElement>(null);

  // Function to get greeting based on current time
  const getTimeBasedGreeting = () => {
    const hour = currentTime.getHours();
    const firstName = currentUser.name.split(' ')[0];

    if (hour >= 5 && hour < 12) {
      return `Good Morning ${firstName} 🌞`;
    } else if (hour >= 12 && hour < 17) {
      return `Good Afternoon ${firstName} ☀️`;
    } else if (hour >= 17 && hour < 21) {
      return `Good Evening ${firstName} 🌆`;
    } else {
      return `Good Night ${firstName} 🌙`;
    }
  };

  useEffect(() => {
    const updateGreeting = () => {
      setCurrentTime(new Date());
      setGreeting(getTimeBasedGreeting());
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [currentTime]);

  // ✅ Flatten all songs from the database dynamically
  const getAllSongs = () => {
    const allSongs: any[] = [];
    Object.values(songsDatabase).forEach((era) => {
      Object.values(era).forEach((lang) => {
        lang.singers.forEach((artist: any) => {
          artist.songs.forEach((song: any) => {
            allSongs.push({
              ...song,
              artist: artist.name,
              cover: artist.image
            });
          });
        });
      });
    });
    return allSongs;
  };

  const allSongs = getAllSongs();

  // Audio playback function
  const playSong = (url: string) => {
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.play().catch(err => console.error('Playback error:', err));
    }
  };

  // Frequently played: first 3 songs
  const frequentlyPlayed = allSongs.slice(0, 3);

  // Trending music: next 6 songs
  const trendingMusic = allSongs.slice(3, 9);

  const favoriteArtists = [
    { name: 'Arijit Singh', image: 'https://readdy.ai/api/search-image?query=modern%20Bollywood%20male%20singer%2C%20contemporary%20Indian%20musician%2C%20current%20playback%20singer&width=150&height=150&seq=301&orientation=squarish' },
    { name: 'Sid Sriram', image: 'https://readdy.ai/api/search-image?query=modern%20Telugu%20singer%2C%20contemporary%20South%20Indian%20musician%2C%20current%20playback%20singer&width=150&height=150&seq=302&orientation=squarish' },
    { name: 'Ed Sheeran', image: 'https://readdy.ai/api/search-image?query=modern%20pop%20singer%20with%20guitar%2C%20contemporary%20musician%2C%20acoustic%20style%2C%20current%20artist&width=150&height=150&seq=303&orientation=squarish' },
    { name: 'A.R. Rahman', image: 'https://readdy.ai/api/search-image?query=modern%20Indian%20music%20composer%2C%20contemporary%20musician%2C%20Oscar%20winner%20portrait&width=150&height=150&seq=304&orientation=squarish' }
  ];

  return (
    <div className="p-4 pb-20">
      {/* Dynamic Greeting */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
          {greeting}
        </h1>
        <p className="text-gray-600 text-sm mt-1">Welcome back to VibeSync</p>
      </div>

      {/* Frequently Played */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Frequently Played
        </h2>
        <div className="space-y-3">
          {frequentlyPlayed.map((song, index) => (
            <div key={index} className="flex items-center bg-white rounded-lg p-3 border border-gray-200">
              <img 
                src={song.cover} 
                alt={song.title}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="ml-3 flex-1">
                <h3 className="font-medium text-gray-900">{song.title}</h3>
                <p className="text-sm text-gray-600">{song.artist}</p>
              </div>
              <button 
                onClick={() => playSong(song.url)}
                className="p-2 text-gray-400 hover:text-purple-600"
              >
                <i className="ri-play-circle-line text-xl"></i>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Music */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Trending Music
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {trendingMusic.map((song, index) => (
            <div key={index} className="bg-white rounded-lg p-3 border border-gray-200">
              <img 
                src={song.cover} 
                alt={song.title}
                className="w-full h-24 rounded-lg object-cover mb-2"
              />
              <h3 className="font-medium text-sm text-gray-900 truncate">{song.title}</h3>
              <p className="text-xs text-gray-600 truncate">{song.artist}</p>
              <button 
                onClick={() => playSong(song.url)}
                className="mt-2 w-full py-1 text-xs bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-md"
              >
                Play
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Favorite Artists */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Favorite Artists
        </h2>
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {favoriteArtists.map((artist, index) => (
            <div key={index} className="flex-shrink-0 text-center">
              <img 
                src={artist.image} 
                alt={artist.name}
                className="w-16 h-16 rounded-full object-cover mx-auto mb-2 border-2 border-purple-200"
              />
              <p className="text-xs text-gray-700 font-medium">{artist.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-3 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Your Music Stats
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{currentUser.songsPlayed}</p>
            <p className="text-sm text-gray-600">Songs Played</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{Math.floor(currentUser.totalListeningTime / 60)}h</p>
            <p className="text-sm text-gray-600">Listening Time</p>
          </div>
        </div>
      </div>

      {/* Hidden Audio Player */}
      <audio ref={audioRef} controls className="w-full mt-4" />
    </div>
  );
};

export default HomeTab;
