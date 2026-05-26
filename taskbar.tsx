"use client"

import { useState, useEffect } from "react"

export default function Taskbar({
  onStartClick,
  openWindows,
}: {
  onStartClick: () => void
  openWindows: { id: string; title: string; icon: React.ReactNode }[]
}) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="fixed bottom-0 left-0 right-0 h-8 win-window flex items-center justify-between px-1 z-[9998]">
      <div className="flex items-center gap-1">
        {/* Start Button */}
        <button
          className="win-button flex items-center gap-1 h-6 font-bold text-xs"
          onClick={onStartClick}
        >
          <span className="text-base">🪟</span>
          <span>Start</span>
        </button>

        {/* Divider */}
        <div className="w-[2px] h-6 bg-[#808080] border-r border-white ml-1" />

        {/* Open Windows */}
        <div className="flex gap-1 ml-1">
          {openWindows.map((win) => (
            <button
              key={win.id}
              className="win-button h-6 flex items-center gap-1 text-xs max-w-[120px] truncate"
            >
              <span className="w-4 h-4">{win.icon}</span>
              <span className="truncate">{win.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* System Tray */}
      <div className="win-inset h-6 px-2 flex items-center gap-2 text-xs">
        <span>🔊</span>
        <span>
          {time.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}
        </span>
      </div>
    </div>
  )
}
