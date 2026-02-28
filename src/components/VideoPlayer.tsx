'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Maximize2, Volume2, VolumeX, Camera } from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  title?: string;
  showControls?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
}

export default function VideoPlayer({
  src,
  title = 'Live Feed',
  showControls = true,
  autoPlay = true,
  muted = true,
  loop = true,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);
  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden bg-gray-900 group">
      {/* Live Badge */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2 px-2 py-1 bg-red-500/90 rounded-lg">
        <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
        <span className="text-xs font-medium text-white">LIVE</span>
      </div>

      {/* Camera Label */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-2 px-2 py-1 bg-black/50 rounded-lg">
        <Camera size={12} className="text-white" />
        <span className="text-xs text-white">{title}</span>
      </div>

      {/* Video */}
      <video
        ref={videoRef}
        src={src}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline
        className="w-full h-full object-cover"
      />

      {/* AI Detection Overlay - Demo simulation */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Simulated bounding box */}
        <div className="absolute top-[30%] left-[40%] w-20 h-16 border-2 border-green-400 rounded">
          <span className="absolute -top-5 left-0 text-[10px] bg-green-400 text-white px-1 rounded">
            Packet 98%
          </span>
        </div>
        <div className="absolute top-[45%] left-[55%] w-20 h-16 border-2 border-green-400 rounded">
          <span className="absolute -top-5 left-0 text-[10px] bg-green-400 text-white px-1 rounded">
            Packet 95%
          </span>
        </div>
      </div>

      {/* Controls */}
      {showControls && (
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
              >
                {isPlaying ? (
                  <Pause size={16} className="text-white" />
                ) : (
                  <Play size={16} className="text-white" />
                )}
              </button>
              <button
                onClick={toggleMute}
                className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
              >
                {isMuted ? (
                  <VolumeX size={16} className="text-white" />
                ) : (
                  <Volume2 size={16} className="text-white" />
                )}
              </button>
            </div>
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
            >
              <Maximize2 size={16} className="text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
