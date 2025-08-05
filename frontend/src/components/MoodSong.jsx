import React, { useRef, useState } from "react";
import "../components/MoodSongs.css";

const MoodSongs = ({ songs }) => {
  const [isPlaying, setIsPlaying] = useState(null);
  const audioRefs = useRef([]);

  const handlePlayPause = (idx) => {
    const currentAudio = audioRefs.current[idx];

    if (!currentAudio) return;

    // If the same song is playing, pause it
    if (isPlaying === idx) {
      currentAudio.pause();
      setIsPlaying(null);
    } else {
      // Pause the previously playing song
      if (audioRefs.current[isPlaying]) {
        audioRefs.current[isPlaying].pause();
        audioRefs.current[isPlaying].currentTime = 0;
      }

      currentAudio.play();
      setIsPlaying(idx);
    }
  };

  return (
    <div className="songs-parent">
      <h2>Recommended Songs</h2>
      <div className="song-wrapper">
        {songs.map((song, idx) => {
          return (
            <div className="song-container" key={idx}>
              <div className="title">
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </div>
              <div className="buttons">
                <audio
                  ref={(el) => (audioRefs.current[idx] = el)}
                  src={song.audio}
                  controls
                  autoPlay={isPlaying === idx}
                  style={{ display: "none" }}
                ></audio>
                <div onClick={() => handlePlayPause(idx)}>
                  {isPlaying === idx ? (
                    <>
                      <i className="ri-pause-large-line"></i>
                    </>
                  ) : (
                    <>
                      <i className="ri-play-large-line"></i>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MoodSongs;