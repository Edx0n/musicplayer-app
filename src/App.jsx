import React, { useEffect } from 'react';
import { useMusicPlayerStore } from './useMusicPlayerStore';
import { Sidebar } from './components/Sidebar';
import { NowPlaying } from './components/NowPlaying';
import { PlayerControls } from './components/PlayerControls';
import { Playlist } from './components/Playlist';
import './App.css';

function App() {
  const { isPlaying, progress, duration, setProgress, playPause, nextSong, prevSong } = useMusicPlayerStore();

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(progress + (1 / duration));
        if (progress >= 1) {
          nextSong(); // Auto-advance to next song if progress finishes
        }
      }, 1000); // Update every second
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress, duration, setProgress, nextSong]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      switch (event.code) {
        case 'Space':
          event.preventDefault(); // Prevent default scroll behavior
          playPause();
          break;
        case 'ArrowRight':
          nextSong();
          break;
        case 'ArrowLeft':
          prevSong();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [playPause, nextSong, prevSong]);

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <NowPlaying />
        <PlayerControls />
        <Playlist />
      </main>
    </div>
  );
}

export default App;

