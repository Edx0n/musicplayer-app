import React from 'react';
import { useMusicPlayerStore } from '../useMusicPlayerStore';

export function Playlist() {
  const { playlists, currentPlaylistId, songs, setSong, getCurrentSong } = useMusicPlayerStore();

  const activePlaylist = playlists.find(p => p.id === currentPlaylistId);
  const currentSong = getCurrentSong();

  if (!activePlaylist) {
    return (
      <section className="playlist">
        <h3>Playlist</h3>
        <p>No playlist selected.</p>
      </section>
    );
  }

  const playlistSongs = activePlaylist.songIds.map(id => songs.find(s => s.id === id));

  return (
    <section className="playlist">
      <h3>{activePlaylist.name}</h3>
      <ul>
        {playlistSongs.map((song) => (
          <li
            key={song.id}
            onClick={() => setSong(song.id)}
            className={currentSong && currentSong.id === song.id ? 'active' : ''}
          >
            <img src={song.coverArt} alt={`${song.title} cover`} />
            <div className="song-info">
              <p>{song.title}</p>
              <p className="artist">{song.artist}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

