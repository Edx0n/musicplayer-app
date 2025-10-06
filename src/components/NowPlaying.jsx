import React from 'react';
import { useMusicPlayerStore } from '../useMusicPlayerStore';

export function NowPlaying() {
  const { getCurrentSong, isPlaying } = useMusicPlayerStore();
  const currentSong = getCurrentSong();

  if (!currentSong) {
    return (
      <div className="now-playing">
        <h3>No song playing</h3>
        <p>Select a playlist and song to start.</p>
      </div>
    );
  }

  return (
    <section className={`now-playing ${isPlaying ? 'playing' : ''}`}>
      <img src={currentSong.coverArt} alt={`${currentSong.title} album art`} />
      <h3>{currentSong.title}</h3>
      <p>{currentSong.artist} - {currentSong.album}</p>
    </section>
  );
}

