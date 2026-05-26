"use client"

import { useState, useRef, useEffect, type ReactNode, type MouseEvent } from "react"

interface WindowProps {
  title: string
  children: ReactNode
  defaultPosition?: { x: number; y: number }
  defaultSize?: { width: number; height: number }
  isOpen: boolean
  onClose: () => void
  zIndex: number
  onFocus: () => void
  icon?: ReactNode
}

export default function Window({
  title,
  children,
  defaultPosition = { x: 50, y: 50 },
  defaultSize = { width: 400, height: 300 },
  isOpen,
  onClose,
  zIndex,
  onFocus,
  icon,
}: WindowProps) {
  const [position, setPosition] = useState(defaultPosition)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isMinimized, setIsMinimized] = useState(false)
  const windowRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return
    setIsDragging(true)
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
    onFocus()
  }

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      if (isDragging) {
        setPosition({
          x: Math.max(0, e.clientX - dragOffset.x),
          y: Math.max(0, e.clientY - dragOffset.y),
        })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, dragOffset])

  if (!isOpen) return null

  return (
    <div
      ref={windowRef}
      className="win-window fixed animate-window-open"
      style={{
        left: position.x,
        top: position.y,
        width: defaultSize.width,
        zIndex,
        display: isMinimized ? "none" : "block",
      }}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div
        className="win-title-bar cursor-move"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
          {icon && <span className="w-4 h-4">{icon}</span>}
          <span className="text-white text-xs font-bold truncate">{title}</span>
        </div>
        <div className="flex gap-[2px]">
          <button
            className="w-4 h-4 win-button flex items-center justify-center text-[10px] font-bold p-0 min-w-0"
            onClick={() => setIsMinimized(true)}
          >
            _
          </button>
          <button
            className="w-4 h-4 win-button flex items-center justify-center text-[10px] font-bold p-0 min-w-0"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div
        className="p-2 overflow-auto"
        style={{ maxHeight: defaultSize.height - 30 }}
      >
        {children}
      </div>
    </div>
  )
}
