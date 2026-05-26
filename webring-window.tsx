"use client"

import Window from "@/components/window"

interface WebringMember {
  name: string
  url: string
  description: string
  icon: string
}

const webringMembers: WebringMember[] = [
  { name: "CyberGoth Central", url: "#", description: "Dark aesthetic resources", icon: "🦇" },
  { name: "Pixel Paradise", url: "#", description: "Retro web design", icon: "👾" },
  { name: "Midnight Radio", url: "#", description: "Underground music zine", icon: "📻" },
  { name: "Digital Decay", url: "#", description: "Art & photography", icon: "📷" },
  { name: "Neon Dreams", url: "#", description: "Synthwave vibes", icon: "🌃" },
  { name: "Ghost in Shell", url: "#", description: "Tech & cyberpunk", icon: "🤖" },
]

interface Props {
  isOpen: boolean
  onClose: () => void
  zIndex: number
  onFocus: () => void
}

export default function WebringWindow({ isOpen, onClose, zIndex, onFocus }: Props) {
  return (
    <Window
      title="Webring"
      isOpen={isOpen}
      onClose={onClose}
      zIndex={zIndex}
      onFocus={onFocus}
      defaultPosition={{ x: 450, y: 80 }}
      defaultSize={{ width: 320, height: 400 }}
      icon="🌐"
    >
      <div className="p-2">
        <div className="win-inset p-3 mb-3 text-center">
          <div className="text-lg mb-1">🔗</div>
          <h3 className="text-xs font-bold text-black">The Underground Webring</h3>
          <p className="text-[9px] text-[#808080] mt-1">Connecting cool sites since 1999</p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-2 mb-3">
          <button className="win-button text-[10px]">⬅️ Prev</button>
          <button className="win-button text-[10px]">🎲 Random</button>
          <button className="win-button text-[10px]">Next ➡️</button>
        </div>

        {/* Member List */}
        <div className="win-inset p-2 max-h-[180px] overflow-y-auto">
          <h4 className="text-[10px] font-bold text-black mb-2">🌐 Ring Members:</h4>
          {webringMembers.map((member, index) => (
            <a
              key={index}
              href={member.url}
              className="block mb-2 p-2 hover:bg-[#000080] hover:text-white transition-colors group"
            >
              <div className="flex items-center gap-2">
                <span>{member.icon}</span>
                <div>
                  <div className="text-xs font-bold text-[#000080] group-hover:text-white">{member.name}</div>
                  <div className="text-[9px] text-[#808080] group-hover:text-[#c0c0c0]">{member.description}</div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Join Button */}
        <div className="mt-3 text-center">
          <button className="win-button text-[10px]">
            ✨ Join the Ring
          </button>
        </div>

        <p className="text-[9px] text-[#808080] mt-2 text-center">
          {webringMembers.length} sites in the ring
        </p>
      </div>
    </Window>
  )
}
