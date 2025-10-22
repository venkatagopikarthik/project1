import { useState } from 'react';

interface RemixTabProps {
  onChatBotToggle?: () => void;
}

export default function RemixTab({ onChatBotToggle }: RemixTabProps) {
  const [selectedSong, setSelectedSong] = useState<any>(null);
  const [selectedStyle, setSelectedStyle] = useState('');
  const [generatedRemix, setGeneratedRemix] = useState<any>(null);
  const [currentSongUrl, setCurrentSongUrl] = useState<string | null>(null);

  // Demo classic songs with working MP3 links
  const classicSongs = [
    { id: 1, title: 'Lag Jaa Gale', artist: 'Lata Mangeshkar', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { id: 2, title: 'My Way', artist: 'Frank Sinatra', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { id: 3, title: 'Bhale Manchi Roju', artist: 'Ghantasala', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
  ];

  const remixStyles = ['EDM', 'Hip-Hop', 'Acoustic'];

  const generateRemix = () => {
    if (!selectedSong || !selectedStyle) return;
    const remixUrl = selectedSong.url; // For demo, same audio
    setGeneratedRemix({ ...selectedSong, title: `${selectedSong.title} (${selectedStyle} Remix)`, url: remixUrl });
    setCurrentSongUrl(remixUrl);
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">AI Remix</h2>

      <h3>Select a Song</h3>
      <div className="flex space-x-4">
        {classicSongs.map(song => (
          <button
            key={song.id}
            onClick={() => setSelectedSong(song)}
            className={`px-4 py-2 border rounded ${selectedSong?.id === song.id ? 'border-purple-600 bg-purple-50' : 'border-gray-300'}`}
          >
            {song.title}
          </button>
        ))}
      </div>

      {selectedSong && (
        <>
          <h3>Select Remix Style</h3>
          <div className="flex space-x-4">
            {remixStyles.map(style => (
              <button
                key={style}
                onClick={() => setSelectedStyle(style)}
                className={`px-4 py-2 border rounded ${selectedStyle === style ? 'border-purple-600 bg-purple-50' : 'border-gray-300'}`}
              >
                {style}
              </button>
            ))}
          </div>
        </>
      )}

      {selectedSong && selectedStyle && !generatedRemix && (
        <button onClick={generateRemix} className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg">
          Generate Remix
        </button>
      )}

      {generatedRemix && (
        <div className="mt-4 p-4 border rounded">
          <h3 className="font-bold">{generatedRemix.title}</h3>
          <button
            onClick={() => setCurrentSongUrl(generatedRemix.url)}
            className="px-4 py-2 bg-purple-500 text-white rounded mt-2"
          >
            Play Remix
          </button>
        </div>
      )}

      {currentSongUrl && (
        <audio controls autoPlay className="w-full mt-4">
          <source src={currentSongUrl} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      )}

      {onChatBotToggle && (
        <button onClick={onChatBotToggle} className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full mt-4">
          Open ChatBot 🤖
        </button>
      )}
    </div>
  );
}
