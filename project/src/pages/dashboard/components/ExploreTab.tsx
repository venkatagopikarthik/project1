import { useState, useRef } from 'react';
import { songsDatabase } from '../../../mocks/songs';

const ExploreTab = () => {
  const [selectedEra, setSelectedEra] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<any>(null);
  const [showLyrics, setShowLyrics] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const eras = [
    { id: 'pioneers', name: 'Pioneers & Early Era', period: 'Pre-1950s' },
    { id: 'golden', name: 'Golden Era', period: '1950s–1970s' },
    { id: 'late20th', name: 'Late 20th Century', period: '1980s–1990s' },
    { id: 'modern', name: 'Modern Era', period: '2000s–Present' }
  ];

  const languages = ['hindi', 'english', 'telugu'];

  // Flatten all songs in selected era & language
  const getSongsByArtist = (eraId: string, language: string, artistName: string) => {
    const era: any = (songsDatabase as any)[eraId];
    if (!era) return [];
    const langData = era[language];
    if (!langData) return [];
    const songs: any[] = [];
    langData.singers.forEach((singer: any) => {
      if (singer.name === artistName) {
        singer.songs.forEach((song: any) => {
          songs.push({
            ...song,
            artist: singer.name,
            cover: singer.image,
            id: song.id || `${singer.id}_${song.title.replace(/\s+/g, '_')}`
          });
        });
      }
    });
    return songs;
  };

  const getArtists = (eraId: string, language: string) => {
    const era: any = (songsDatabase as any)[eraId];
    if (!era) return [];
    const langData = era[language];
    if (!langData) return [];
    return langData.singers || [];
  };

  const renderEraSelection = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Choose Era</h2>
      <div className="grid grid-cols-1 gap-3">
        {eras.map((era) => (
          <div
            key={era.id}
            onClick={() => setSelectedEra(era.id)}
            className="bg-white rounded-lg border p-4 cursor-pointer hover:border-purple-500"
          >
            <h3 className="font-semibold">{era.name}</h3>
            <p className="text-sm text-gray-500">{era.period}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderLanguageSelection = () => (
    <div className="space-y-4">
      <button onClick={() => setSelectedEra(null)}>← Back to Eras</button>
      <h2 className="text-lg font-semibold">Choose Language</h2>
      <div className="flex gap-3">
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => setSelectedLanguage(lang)}
            className="bg-white border p-2 rounded hover:border-purple-500"
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );

  const renderArtistSelection = () => {
    const artists = getArtists(selectedEra!, selectedLanguage!);
    return (
      <div className="space-y-4">
        <button onClick={() => setSelectedLanguage(null)}>← Back to Languages</button>
        <h2 className="text-lg font-semibold">Choose Artist</h2>
        <div className="space-y-2">
          {artists.map((artist: any) => (
            <div
              key={artist.id}
              onClick={() => setSelectedArtist(artist)}
              className="bg-white border p-4 rounded cursor-pointer hover:border-purple-500 flex items-center gap-3"
            >
              <img src={artist.image} className="w-12 h-12 rounded-full" />
              <div>
                <h3 className="font-semibold">{artist.name}</h3>
                <p className="text-sm">{artist.songs.length} songs</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Audio playback function
  const playSong = (url: string) => {
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.play().catch(err => console.error('Playback error:', err));
    }
  };

  const renderArtistSongs = () => {
    const songs = getSongsByArtist(selectedEra!, selectedLanguage!, selectedArtist.name);
    return (
      <div className="space-y-4">
        <button onClick={() => setSelectedArtist(null)}>← Back to Artists</button>
        <h2 className="text-lg font-semibold">{selectedArtist.name} Songs</h2>
        {songs.map((song) => (
          <div key={song.id} className="bg-white border p-3 rounded">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={song.cover} className="w-12 h-12 rounded" />
                <div>
                  <h3 className="font-medium">{song.title}</h3>
                  <p className="text-sm">{song.album} • {song.year}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => playSong(song.url)}
                  className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white hover:from-purple-600 hover:to-blue-600"
                >
                  ▶️
                </button>
                <button onClick={() => setShowLyrics(showLyrics === song.id ? null : song.id)}>📝</button>
              </div>
            </div>
            {showLyrics === song.id && (
              <pre className="text-sm mt-2 bg-gray-50 p-2 rounded">{song.lyrics || 'No lyrics'}</pre>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="p-4 pb-20">
      {!selectedEra && renderEraSelection()}
      {selectedEra && !selectedLanguage && renderLanguageSelection()}
      {selectedEra && selectedLanguage && !selectedArtist && renderArtistSelection()}
      {selectedEra && selectedLanguage && selectedArtist && renderArtistSongs()}
      
      {/* Hidden Audio Player */}
      <audio ref={audioRef} controls className="w-full mt-4" />
    </div>
  );
};

export default ExploreTab;
