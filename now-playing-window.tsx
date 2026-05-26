"use client"

import { useState, useEffect } from "react"
import Window from "@/components/window"

interface Props {
  isOpen: boolean
  onClose: () => void
  zIndex: number
  onFocus: () => void
}

export default function NowPlayingWindow({ isOpen, onClose, zIndex, onFocus }: Props) {
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState(45)
  const [volume, setVolume] = useState(75)

  // Simulate progress
  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5))
    }, 500)
    return () => clearInterval(interval)
  }, [isPlaying])

  // Visualizer bars
  const [bars, setBars] = useState([3, 5, 2, 7, 4, 6, 3, 5, 4, 6, 2, 5])
  
  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setBars(bars.map(() => Math.floor(Math.random() * 8) + 1))
    }, 150)
    return () => clearInterval(interval)
  }, [isPlaying, bars])

  return (
    <Window
      title="Now Playing"
      isOpen={isOpen}
      onClose={onClose}
      zIndex={zIndex}
      onFocus={onFocus}
      defaultPosition={{ x: 350, y: 250 }}
      defaultSize={{ width: 300, height: 320 }}
      icon="🎵"
    >
      <div className="p-3">
        {/* Album Art */}
        <div className="win-inset p-1 mb-3 mx-auto w-fit">
          <div className="w-32 h-32 bg-gradient-to-br from-[#000080] to-[#1084d0] flex items-center justify-center relative overflow-hidden">
            <span className="text-5xl animate-spin-slow">💿</span>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>

        {/* Track Info */}
        <div className="text-center mb-3">
          <div className="text-xs font-bold text-black truncate">Happy House</div>
          <div className="text-[10px] text-[#808080]">Siouxsie and the Banshees</div>
          <div className="text-[9px] text-[#a0a0a0]">Kaleidoscope (1980)</div>
        </div>

        {/* Visualizer */}
        <div className="win-inset p-2 mb-3">
          <div className="flex items-end justify-center gap-[2px] h-8">
            {bars.map((height, i) => (
              <div
                key={i}
                className="w-3 bg-[#00ff00] transition-all duration-75"
                style={{ height: `${height * 4}px` }}
              />
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="win-inset h-3 relative">
            <div 
              className="h-full bg-[#000080]" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-[#808080] mt-1">
            <span>1:45</span>
            <span>3:52</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-1 mb-3">
          <button className="win-button text-sm p-1 min-w-8">⏮️</button>
          <button 
            className="win-button text-sm p-1 min-w-8"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? "⏸️" : "▶️"}
          </button>
          <button className="win-button text-sm p-1 min-w-8">⏭️</button>
          <button className="win-button text-sm p-1 min-w-8">🔀</button>
          <button className="win-button text-sm p-1 min-w-8">🔁</button>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2">
          <span className="text-xs">🔊</span>
          <div className="flex-1 win-inset h-3 relative cursor-pointer" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const x = e.clientX - rect.left
            setVolume(Math.round((x / rect.width) * 100))
          }}>
            <div 
              className="h-full bg-[#808080]" 
              style={{ width: `${volume}%` }}
            />
          </div>
          <span className="text-[9px] text-[#808080] w-8">{volume}%</span>
        </div>
      </div>
    </Window>
  )
}
