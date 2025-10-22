import { useState } from 'react';
import { songsDatabase } from '../../../mocks/songs';
import { currentUser, addActivity } from '../../../mocks/userData';

const DownloadsTab: React.FC = () => {
  const [selectedSongs, setSelectedSongs] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  // Flatten all songs from songsDatabase
  const allSongs: any[] = [];
  Object.values(songsDatabase).forEach((era: any) => {
    Object.values(era).forEach((lang: any) => {
      lang.singers.forEach((singer: any) => {
        singer.songs.forEach((song: any) => {
          allSongs.push({
            ...song,
            id: song.id || `${singer.id}_${song.title.replace(/\s+/g, '_')}`,
            artist: singer.name,
            cover: singer.image
          });
        });
      });
    });
  });

  // Get downloaded songs from currentUser
  const downloadedSongs = currentUser.downloadedSongs
    .map((songId) => allSongs.find((s) => s.id === songId))
    .filter(Boolean);

  const totalSize = downloadedSongs.length * 4.2; // Approximate MB

  const handleSelectSong = (songId: string) => {
    setSelectedSongs((prev) =>
      prev.includes(songId) ? prev.filter((id) => id !== songId) : [...prev, songId]
    );
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedSongs([]);
    } else {
      setSelectedSongs(downloadedSongs.map((song) => song!.id));
    }
    setSelectAll(!selectAll);
  };

  const handleDeleteSelected = () => {
    if (selectedSongs.length === 0) return;

    if (confirm(`Delete ${selectedSongs.length} selected songs?`)) {
      currentUser.downloadedSongs = currentUser.downloadedSongs.filter(
        (id) => !selectedSongs.includes(id)
      );
      addActivity({
        type: 'download',
        details: `Deleted ${selectedSongs.length} downloaded songs`
      });
      setSelectedSongs([]);
      setSelectAll(false);
      window.location.reload();
    }
  };

  const handlePlaySong = (song: any) => {
    alert(`Playing: ${song.title} by ${song.artist}`);
  };

  const handleDeleteSong = (songId: string, songTitle: string) => {
    if (confirm(`Delete "${songTitle}" from downloads?`)) {
      currentUser.downloadedSongs = currentUser.downloadedSongs.filter((id) => id !== songId);
      addActivity({
        type: 'download',
        details: `Deleted "${songTitle}" from downloads`
      });
      window.location.reload();
    }
  };

  return (
    <div className="p-4 pb-20">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
          Downloads
        </h1>
        <p className="text-gray-600 text-sm">Manage your offline music collection</p>
      </div>

      {/* Storage Info */}
      <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-gray-900">Storage Used</h2>
          <span className="text-sm text-gray-600">{totalSize.toFixed(1)} MB</span>
        </div>
        <div className="w-full bg-white rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
            style={{ width: `${Math.min((totalSize / 100) * 100, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-1">{downloadedSongs.length} songs downloaded</p>
      </div>

      {downloadedSongs.length === 0 ? (
        <div className="text-center py-12">
          <i className="ri-download-cloud-line text-6xl text-gray-300 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Downloads Yet</h3>
          <p className="text-gray-600 mb-4">Download songs to listen offline</p>
          <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg">
            Browse Music
          </button>
        </div>
      ) : (
        <>
          {/* Bulk Actions */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={handleSelectAll}
                  className="sr-only"
                />
                <div
                  className={`w-5 h-5 border-2 rounded ${
                    selectAll ? 'bg-purple-500 border-purple-500' : 'border-gray-300'
                  } flex items-center justify-center`}
                >
                  {selectAll && <i className="ri-check-line text-white text-sm"></i>}
                </div>
                <span className="ml-2 text-sm text-gray-700">Select All</span>
              </label>
            </div>
            {selectedSongs.length > 0 && (
              <button
                onClick={handleDeleteSelected}
                className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm"
              >
                Delete ({selectedSongs.length})
              </button>
            )}
          </div>

          {/* Downloaded Songs List */}
          <div className="space-y-3">
            {downloadedSongs.map((song) => (
              <div key={song!.id} className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center">
                  {/* Checkbox */}
                  <label className="flex items-center cursor-pointer mr-3">
                    <input
                      type="checkbox"
                      checked={selectedSongs.includes(song!.id)}
                      onChange={() => handleSelectSong(song!.id)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 border-2 rounded ${
                        selectedSongs.includes(song!.id) ? 'bg-purple-500 border-purple-500' : 'border-gray-300'
                      } flex items-center justify-center`}
                    >
                      {selectedSongs.includes(song!.id) && <i className="ri-check-line text-white text-sm"></i>}
                    </div>
                  </label>

                  {/* Song Info */}
                  <img src={song!.cover} alt={song!.title} className="w-12 h-12 rounded-lg object-cover mr-3" />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{song!.title}</h3>
                    <p className="text-sm text-gray-600">{song!.artist}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handlePlaySong(song)}
                      className="p-2 text-gray-400 hover:text-purple-600"
                    >
                      <i className="ri-play-circle-line text-xl"></i>
                    </button>
                    <button
                      onClick={() => handleDeleteSong(song!.id, song!.title)}
                      className="p-2 text-gray-400 hover:text-red-600"
                    >
                      <i className="ri-delete-bin-line text-xl"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Clear All Button */}
          <div className="mt-6">
            <button
              onClick={() => {
                if (confirm('Delete all downloaded songs?')) {
                  currentUser.downloadedSongs = [];
                  addActivity({ type: 'download', details: 'Cleared all downloaded songs' });
                  window.location.reload();
                }
              }}
              className="w-full py-3 border border-red-500 text-red-500 rounded-lg font-medium hover:bg-red-50"
            >
              Clear All Downloads
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DownloadsTab;
