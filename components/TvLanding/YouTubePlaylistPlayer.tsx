"use client";

// reference: https://chatgpt.com/share/68d71b1c-b0b4-800c-9c47-3893a5f4c165

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface Props {
  playlistId: string;
  width?: string;
  height?: string;
}

export default function YouTubePlaylistPlayer({
  playlistId,
  width = "100%",
  height = "100%",
}: Props) {
  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [centerPressCount, setCenterPressCount] = useState(0);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const initPlayer = () => {
      playerRef.current = new window.YT.Player("yt-player", {
        height,
        width,
        playerVars: {
          autoplay: 1,            // start automatically
          mute: 0,                // avoid autoplay restrictions
          rel: 0,                 // don't show related videos at the end
          modestbranding: 1,      // minimal YouTube branding
          controls: 0,            // hide default player controls
          disablekb: 1,           // disable keyboard shortcuts
          fs: 0,                  // remove fullscreen button
          iv_load_policy: 3,      // hide annotations & cards
          cc_load_policy: 1,      // show captions by default
          playsinline: 1          // avoid forcing fullscreen on mobile
        },
        events: {
          onReady: (event: any) => {
            event.target.loadPlaylist({
              listType: "playlist",
              list: playlistId,
              index: 0,
              suggestedQuality: "hd720",
            });
            setIsReady(true);
            setIsPlaying(true);
          },
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              setIsPlaying(false);
            }
          },
        },
      });
    };

    // Check if YouTube API is already loaded (navigation case)
    if (window.YT && window.YT.Player) {
      initPlayer();
    } else if (!window.YT) {
      // First load - need to load the script
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);

      window.onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
    }

    // Cleanup: destroy player on unmount
    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, [playlistId, height, width]);

  // Handle Fire TV remote keys
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Down arrow: Count presses to start playing (5 times required)
      if (event.key === "ArrowDown") {
        if (showHint) {
          const newCount = centerPressCount + 1;
          setCenterPressCount(newCount);

          // Start playing after 5 presses
          if (newCount >= 5) {
            setShowHint(false);
            if (playerRef.current && !isPlaying) {
              playerRef.current.playVideo();
              setIsPlaying(true);
            }
          }
        }
        event.preventDefault();
        return;
      }

      // Play/Pause: Play/Pause button OR Center/Select button
      if (event.keyCode === 179 || event.code === "MediaPlayPause" ||
          event.key === "Enter" || event.keyCode === 13) {
        handlePlayPause();
        event.preventDefault();
      }
      // Previous: Left arrow OR Rewind button (<<)
      if (event.key === "ArrowLeft" ||
          event.code === "MediaRewind" || event.keyCode === 227) {
        handlePrev();
        event.preventDefault();
      }
      // Next: Right arrow OR Fast-forward button (>>)
      if (event.key === "ArrowRight" ||
          event.code === "MediaFastForward" || event.keyCode === 228) {
        handleNext();
        event.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, centerPressCount, showHint]);

  const handlePlayPause = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (playerRef.current) playerRef.current.nextVideo();
  };

  const handlePrev = () => {
    if (playerRef.current) playerRef.current.previousVideo();
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* YouTube Player */}
      <div id="yt-player" className="w-[70.052vw] h-[38.333vw]" />

      {/* Loading Overlay - hides YouTube's default play button */}
      {!isReady && (
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      )}

      {/* Hint - Press down button 5 times */}
      {isReady && showHint && (
        <div className="absolute top-4 left-4 bg-black/70 text-white px-4 py-2 rounded">
          Press DOWN ↓ 5 times to play ({centerPressCount}/5)
        </div>
      )}

      {/* Overlay Controls */}
      {isReady && (
        <div
          className={`absolute inset-0 flex items-center justify-center gap-6 transition-opacity duration-300 ${
            isPlaying ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
          }`}
        >
          <button
            onClick={handlePrev}
            className="px-6 py-3 rounded-full bg-black/70 text-white text-xl focus:outline-none focus:ring-4 focus:ring-yellow-400"
          >
            ⏮
          </button>
          <button
            onClick={handlePlayPause}
            className="px-6 py-3 rounded-full bg-black/70 text-white text-xl focus:outline-none focus:ring-4 focus:ring-yellow-400"
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-full bg-black/70 text-white text-xl focus:outline-none focus:ring-4 focus:ring-yellow-400"
          >
            ⏭
          </button>
        </div>
      )}
    </div>
  );
}
