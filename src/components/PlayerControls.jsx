import React from 'react';
import { useMusicPlayerStore } from '../useMusicPlayerStore';

export function PlayerControls() {
  const { isPlaying, playPause, nextSong, prevSong, volume, setVolume, progress, setProgress, duration } = useMusicPlayerStore();

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  const currentTime = formatTime(progress * duration);
  const totalTime = formatTime(duration);

  return (
    <section className="player-controls">
      <div className="control-buttons">
        <button onClick={prevSong} aria-label="Previous song">
          ⏮️
        </button>
        <button onClick={playPause} className="play-pause" aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        <button onClick={nextSong} aria-label="Next song">
          ⏭️
        </button>
      </div>

      <div className="progress-bar-container">
        <span>{currentTime}</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={progress}
          onChange={(e) => setProgress(parseFloat(e.target.value))}
          className="progress-bar"
          aria-label="Song progress"
        />
        <span>{totalTime}</span>
      </div>

      <div className="volume-control">
        <span>🔈</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="volume-slider"
          aria-label="Volume control"
        />
        <span>🔊</span>
      </div>
    </section>
  );
}

