"use client"

import { type ReactNode } from "react"

interface DesktopIconProps {
  icon: ReactNode
  label: string
  onClick: () => void
}

export default function DesktopIcon({ icon, label, onClick }: DesktopIconProps) {
  return (
    <button
      className="flex flex-col items-center gap-1 p-2 hover:bg-[#000080]/30 focus:bg-[#000080]/50 focus:outline-dashed focus:outline-1 focus:outline-white group w-20"
      onClick={onClick}
      onDoubleClick={onClick}
    >
      <div className="w-10 h-10 flex items-center justify-center text-3xl group-focus:brightness-75">
        {icon}
      </div>
      <span className="text-white text-[11px] text-center leading-tight drop-shadow-[1px_1px_0_black]">
        {label}
      </span>
    </button>
  )
}
