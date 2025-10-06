import React from 'react';
import { useMusicPlayerStore } from '../useMusicPlayerStore';

export function Sidebar() {
  const { playlists, currentPlaylistId, setCurrentPlaylist } = useMusicPlayerStore();

  return (
    <aside className="sidebar">
      <h2>My Playlists 🎶</h2>
      <ul>
        {playlists.map((playlist) => (
          <li key={playlist.id}>
            <button
              onClick={() => setCurrentPlaylist(playlist.id)}
              className={playlist.id === currentPlaylistId ? 'active' : ''}
            >
              {playlist.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

