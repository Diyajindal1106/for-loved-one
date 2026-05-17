import { useRef } from "react";

function MusicPlayer() {
  const audioRef = useRef(null);

  const playMusic = () => {
    audioRef.current.play();
  };

  return (
    <div className="music-player">
      <button onClick={playMusic}>
        Play Music
      </button>

      <audio ref={audioRef} loop>
        <source src="/song.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}

export default MusicPlayer;
