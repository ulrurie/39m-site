"use client"

import { useState } from "react"
import Window from "@/components/window"

interface GuestbookEntry {
  id: number
  name: string
  message: string
  date: string
  icon: string
}

const initialEntries: GuestbookEntry[] = [
  { id: 1, name: "xX_DarkAngel_Xx", message: "Cool site! Love the vibes ✨", date: "03/15/24", icon: "🦇" },
  { id: 2, name: "cyber_punk_2077", message: "Found you through the webring!", date: "03/12/24", icon: "🤖" },
  { id: 3, name: "midnight_raven", message: "Your music taste is *chefs kiss*", date: "03/08/24", icon: "🌙" },
  { id: 4, name: "pixel_princess", message: "Signed your guestbook! Sign mine back?", date: "03/01/24", icon: "👾" },
  { id: 5, name: "gothic_rose", message: "Adding you to my links page!", date: "02/28/24", icon: "🥀" },
]

interface Props {
  isOpen: boolean
  onClose: () => void
  zIndex: number
  onFocus: () => void
}

export default function GuestbookWindow({ isOpen, onClose, zIndex, onFocus }: Props) {
  const [entries, setEntries] = useState<GuestbookEntry[]>(initialEntries)
  const [newName, setNewName] = useState("")
  const [newMessage, setNewMessage] = useState("")

  const handleSubmit = () => {
    if (newName.trim() && newMessage.trim()) {
      const icons = ["🌟", "💫", "🎭", "🦋", "🌸", "💀", "🖤", "✨"]
      const randomIcon = icons[Math.floor(Math.random() * icons.length)]
      const newEntry: GuestbookEntry = {
        id: entries.length + 1,
        name: newName,
        message: newMessage,
        date: new Date().toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "2-digit" }),
        icon: randomIcon,
      }
      setEntries([newEntry, ...entries])
      setNewName("")
      setNewMessage("")
    }
  }

  return (
    <Window
      title="Guestbook"
      isOpen={isOpen}
      onClose={onClose}
      zIndex={zIndex}
      onFocus={onFocus}
      defaultPosition={{ x: 250, y: 100 }}
      defaultSize={{ width: 380, height: 450 }}
      icon="📖"
    >
      <div className="p-2">
        <div className="win-inset p-2 mb-3">
          <h3 className="text-xs font-bold text-black mb-2">✍️ Sign the Guestbook!</h3>
          <div className="space-y-2">
            <div>
              <label className="text-[10px] text-black block mb-1">Your Name:</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full win-inset p-1 text-xs text-black bg-white"
                placeholder="xX_YourName_Xx"
              />
            </div>
            <div>
              <label className="text-[10px] text-black block mb-1">Message:</label>
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="w-full win-inset p-1 text-xs text-black bg-white resize-none"
                rows={2}
                placeholder="Leave a message..."
              />
            </div>
            <button 
              onClick={handleSubmit}
              className="win-button text-[10px] w-full"
            >
              📝 Sign Guestbook
            </button>
          </div>
        </div>

        <div className="text-xs text-black mb-2 flex items-center justify-between">
          <span>📜 Recent Entries ({entries.length})</span>
          <span className="text-[#808080]">Page 1 of 1</span>
        </div>

        <div className="win-inset p-2 max-h-[200px] overflow-y-auto">
          {entries.map((entry) => (
            <div key={entry.id} className="mb-3 pb-3 border-b border-dashed border-[#808080] last:border-0 last:mb-0 last:pb-0">
              <div className="flex items-center gap-2 mb-1">
                <span>{entry.icon}</span>
                <span className="font-bold text-[11px] text-[#000080]">{entry.name}</span>
                <span className="text-[9px] text-[#808080]">wrote on {entry.date}:</span>
              </div>
              <p className="text-[10px] text-black pl-5 italic">{`"${entry.message}"`}</p>
            </div>
          ))}
        </div>

        <p className="text-[9px] text-[#808080] mt-2 text-center">
          💌 Leave a message and say hi!
        </p>
      </div>
    </Window>
  )
}
