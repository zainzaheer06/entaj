'use client';

import React from 'react';
import { Video, Grid3X3, Maximize2 } from 'lucide-react';
import VideoPlayer from '@/components/VideoPlayer';

export default function MultiCameraPage() {
  const cameras = [
    { id: 1, name: 'Main Conveyor', src: '/entaj-1.mp4', status: 'online' },
    { id: 2, name: 'Packaging Area', src: '/entaj-2.mp4', status: 'online' },
    { id: 3, name: 'Fresh Line', src: '/entaj-1.mp4', status: 'online' },
    { id: 4, name: 'Frozen Line', src: '/entaj-2.mp4', status: 'online' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#8822d4]/10">
            <Video className="text-[#8822d4]" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Multi-Camera View</h1>
            <p className="text-sm text-gray-500">Monitor all camera feeds simultaneously</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Grid3X3 size={16} />
            2x2 Grid
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#8822d4] text-white rounded-lg text-sm font-medium hover:bg-[#7720b8]">
            <Maximize2 size={16} />
            Fullscreen
          </button>
        </div>
      </div>

      {/* Camera Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cameras.map((camera) => (
          <div key={camera.id} className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${camera.status === 'online' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                <h3 className="font-medium text-gray-900">{camera.name}</h3>
              </div>
              <span className="text-xs text-gray-500">Camera {camera.id}</span>
            </div>
            <div className="aspect-video">
              <VideoPlayer src={camera.src} title={camera.name} />
            </div>
          </div>
        ))}
      </div>

      {/* Camera Status */}
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Camera Status</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cameras.map((camera) => (
            <div key={camera.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <span className={`w-3 h-3 rounded-full ${camera.status === 'online' ? 'bg-green-500' : 'bg-red-500'}`}></span>
              <div>
                <p className="text-sm font-medium text-gray-900">{camera.name}</p>
                <p className="text-xs text-gray-500 capitalize">{camera.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
