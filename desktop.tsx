"use client"

import { useState, useCallback } from "react"
import Window from "@/components/window"
import DesktopIcon from "@/components/desktop-icon"
import Taskbar from "@/components/taskbar"
import AlbumStack from "@/components/album-stack"
import GuestbookWindow from "@/components/guestbook-window"

type WindowId = "profile" | "art" | "albums" | "links" | "guestbook" | "about" | "xogame"

// Art gallery images
const artImages = [
  { id: 1, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ahab%20PC%20%202-Rv7bFbfYt89M4vSUeMcXfqvDaj0C3m.gif", name: "Ahab PC 2.gif" },
  { id: 2, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gun%20shot%20-rF7UaldyDjIJy340JjefmsOZ2nNItB.gif", name: "gun shot.gif" },
  { id: 3, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D8%B5%D9%88%D8%B1%D9%87%20%D8%BA%D9%8A%D8%A8%D8%AA%20%D9%85%D9%84%D9%81%D9%87%D8%A7-xcBTdZwM14XSrfMOgYlt1djKnt6zRP.png", name: "moon_reflection.png" },
  { id: 4, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yso-TGuzLj3wL2mC24si3GZpsMhcTcdvwA.gif", name: "yso.gif" },
  { id: 5, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/INVISIGAL-c-KAzULb2ysu2hQNooWKEWbUqCkQFCi3.png", name: "INVISIGAL-c.png" },
  { id: 6, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/donat%20p4-FFzfNYn3ReyfwbwWsFoXK0JIoHy8OI.png", name: "donat p4.png" },
  { id: 7, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20Project%20%281%29-PoyaWocYcZAKaJDpqKElEUHAZg4LqW.jpg", name: "Revolver Ocelot.jpg" },
  { id: 8, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yuj-ijls9swzpOaycxLQR7emz2APioIO5B.png", name: "yuj.png" },
  { id: 9, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/idk%20-Sheet-G258A3315gXAqFiHaaAJQVFfjlpKsM.png", name: "idk-Sheet.png" },
  { id: 10, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CRYING%20LRO%20XL-NAFiL8Tq0WXVf1BrZonCntfrmmrjYK.png", name: "" },
  { id: 11, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cats%20by%20i.d4-VqRqM8vKXzdktlk4sP2WjzLuZISUnP.png", name: "cats by i.d4.png" },
  { id: 12, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D8%A4copy%20cat-7EflJ9PwxYUXarL8FOnNZB94YBtENV.png", name: "" },
  { id: 13, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HAPPY%20LRO-TttEsKWFixK5OhKZCbQQ9sAwpYn5JR.png", name: "" },
  { id: 14, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/donat%20box%20by%20i.d4-ceIvA4oaxv5slE2JTdVmVRHK5N0IUh.gif", name: "donat box.gif" },
]

// About Me meme images
const aboutMeImages = [
  { id: 1, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2883%29-ZCbM4XZKRBj9hcHdkscXOmMhwJn6Kb.jpg" },
  { id: 2, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2880%29-HFNGQBy1AZ6H2al7jDmXw1JMfkwRwp.jpg" },
  { id: 3, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gray%20Fox%20Sketch%20Metal%20Gear%20Solid%20Artbook-pHEnPFi6NWPMC7o8IaoRhRwgbCfp2c.jpg" },
  { id: 4, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2882%29-xWMU9qGtxQMbxfWxKUbTKW2i2Zjyvq.jpg" },
  { id: 5, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kazuhira%20miller%20meme%20metal%20gear%20solid%20peace%20walker_-CgXAy6bFE0MLu0TocnAOaSqBgzyVqi.jpg" },
  { id: 6, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/NO%21%21%20NOT%20HIM%21%20ANYONE%20BUT%20HIM%21-QAokMWbRXF2of0AhDRYXqCA9Ei9BsM.jpg" },
  { id: 7, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Limbus%20Company%20Sancho%20Limbus%20GIF%20%E2%80%93%20Limbus%20company%20Limbus%20Sancho%20limbus%20%E2%80%93%20Kha%CC%81m%20pha%CC%81%20va%CC%80%20chia%20se%CC%89%20GIF.gif-NzcLFTwLDPM6cb197axaqjrzwGjKU0.jpeg" },
  { id: 8, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gabriel%20%281%29-soxox7XX4xb0ysSTkEBfEC59ufTd0y.jpg" },
  { id: 9, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Elijah%27s%2019th%20birthday%20in%20NZ-BQ216FvMpoXsuog7J73TuyGxXh9GXc.jpg" },
  { id: 10, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kim%20pine%20cosplay-g6f6Fk4iCMLkeA4Kl2nmUR8Cv30AAU.jpg" },
  { id: 11, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2881%29-ZqhYFYJ2C0lsyi20eiQCPukQZfWmSV.jpg" },
  { id: 12, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Joshua%20Graham%20%F0%9F%A4%A4%F0%9F%A4%A4%F0%9F%A4%A4%F0%9F%A4%A4-nHxant6lZYtydb5V5ALVQYaLpwToOe.jpg" },
  { id: 13, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2879%29-WhPjKqbEevg6uUkTX9Yh7PblhNN5Cc.jpg" },
  { id: 14, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%289%29-b3n63q3Uhram7K4btF7AnxAGFsVZcc.gif" },
  { id: 15, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_1078-IGIbJZK0KLAQfdD8bkgY1VqIo59PVp.jpg" },
  { id: 16, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gng___-7jB1D3AnO8COAm2AvV5tkoLm5soMe7.jpg" },
  { id: 17, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hes%20such%20a%20cutie%20patootie-finbZLHlH0byaWAxHUI7BM45S0tUhq.jpg" },
  { id: 18, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Surprised%20durr%20face-hQUxsaITpKPeUkyHKhynvjCcB7MZ9u.jpg" },
  { id: 19, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/64b507be40de4388bc0b9ce781ebf14c~tplv-jj85edgx6n-image-origin-E4N8px5CU7DebFyCY8RmNRSmQVWDJ2.jpeg" },
  { id: 20, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-01-31%20180601-IeOazUYtrPvb0NCaaOfP3oQxuq6SlL.png" },
  { id: 21, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2854%29-rTUUObaQdGYMXhzhrjQFJ6WiALva7Y.jpg" },
  { id: 22, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8f069636-0664-439a-8b60-2a11bad14ec4-th5opcQ7l8v9UxeaXBKc28LG145mgP.jpg" },
  { id: 23, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4102-5kJlVNO8jLawKTzoFs8muxo1hdxQsm.jpg" },
  { id: 24, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2855%29-m1tIld6WK4ZdwtK5CX3XhtBuWrsqqJ.jpg" },
  { id: 25, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ghost-39m-export1-ShyDSaY7TJAqWMoa8Fd3LymQuiNZIG.gif" },
  { id: 26, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/The-Governor-9pkGEne3KXq5ONeAUsX0zXYfNXQPdq.jpg" },
  { id: 27, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D0%98%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2%D0%BE%20%D0%B4%D0%B5%D1%82%D1%81%D1%82%D0%B2%D0%BE-fHxLM4KGkKnbFcrJGqKsM1PiMrhnAc.webp" },
  { id: 28, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Luke%20Skywalker_-Pt8dPUk2KFAVR4ZW97vIZ6WyIsCdXg.jpg" },
  { id: 29, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1f0590c9ba9d5271784327dc9c89d9ee-irbSyyL61IF789G73LvmPenInFlcqv.jpg" },
  { id: 30, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%287%29-g4wpEVMf36wDwX4XZQcSqSt3UrO27x.jpeg" },
  { id: 31, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2025-11-13_225449-iLIke6SgpQq74svsWVL9WcvhqKmyqv.png" },
  { id: 32, src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Robert%20and%20Courtney%20from%20dispatch_-VRmwfM2pDqAUsm2btnFVzIN1bhHybf.jpg" },
]

interface WindowState {
  id: WindowId
  title: string
  isOpen: boolean
  zIndex: number
  icon: React.ReactNode
}

export default function Desktop() {
  const [windows, setWindows] = useState<WindowState[]>([
    { id: "profile", title: "Profile.exe", isOpen: true, zIndex: 1, icon: "👤" },
    { id: "about", title: "About Me", isOpen: false, zIndex: 1, icon: "📝" },
    { id: "art", title: "Art Gallery", isOpen: false, zIndex: 1, icon: "🎨" },
    { id: "albums", title: "My Albums", isOpen: false, zIndex: 1, icon: "💿" },
    { id: "links", title: "My Links", isOpen: false, zIndex: 1, icon: "🔗" },
    { id: "guestbook", title: "Guestbook", isOpen: false, zIndex: 1, icon: "📖" },
  ])
  
  const [maxZIndex, setMaxZIndex] = useState(1)
  const [showStartMenu, setShowStartMenu] = useState(false)
  const [lightboxImage, setLightboxImage] = useState<{ src: string; name: string } | null>(null)

  const openWindow = useCallback((id: WindowId) => {
    setMaxZIndex((prev) => prev + 1)
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, isOpen: true, zIndex: maxZIndex + 1 }
          : w
      )
    )
    setShowStartMenu(false)
  }, [maxZIndex])

  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: false } : w))
    )
  }, [])

  const focusWindow = useCallback((id: WindowId) => {
    setMaxZIndex((prev) => prev + 1)
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, zIndex: maxZIndex + 1 } : w
      )
    )
  }, [maxZIndex])

  const openWindows = windows.filter((w) => w.isOpen)

  // Favorite albums data with Spotify URLs
  const albums = [
    { id: 1, title: "Valleyheart", artist: "She Wants Revenge", song: "Suck It Up", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/valleyheart.%20jpg-EPQ5f6LSL2jsU7X8tEcYeEDwU4bAJC.jpg", spotifyUrl: "https://open.spotify.com/search/she%20wants%20revenge%20suck%20it%20up" },
    { id: 2, title: "Kaleidoscope", artist: "Siouxsie and the Banshees", song: "Happy House", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/siouxsie.jpg-BOTCRubUXht6W2K6LmJznTuoM9vzJE.png", spotifyUrl: "https://open.spotify.com/search/siouxsie%20banshees%20happy%20house" },
    { id: 3, title: "Tokenai Namae", artist: "Seifuku Kanro Club", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tokenai_namae.%20jpg-nhA4RC45O4Qf5g9llk58YcsexUmHSU.jpg", spotifyUrl: "https://open.spotify.com/search/seifuku%20kanro%20club" },
    { id: 4, title: "Around the Fur", artist: "Deftones", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/deftones.%20jpg-RF6UI2HhC0a8drs5yHQgqjsBoiEoGJ.jpg", spotifyUrl: "https://open.spotify.com/search/deftones%20around%20the%20fur" },
    { id: 5, title: "The Classic Collection", artist: "Alps Cru", song: "Just Can't Explain", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ars_collection.%20jpg-6hwEe7UgVJkW5LJ8odIOspn5t69Z92.webp", spotifyUrl: "https://open.spotify.com/search/alps%20cru%20just%20can%27t%20explain" },
    { id: 6, title: "Three Cheers for the Newlydeads", artist: "Ashbury Heights", song: "Christ", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/three_cheers.%20jpg-2cMMWeA3dBHrYAwlfwmMzMoT8hePFm.webp", spotifyUrl: "https://open.spotify.com/search/ashbury%20heights%20christ" },
    { id: 7, title: "Buffalo Replaced", artist: "Mitski", song: "Buffalo Replaced", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/buffalo_replaced.jpg-1MXZTFr0ctjUK8pr2esUuGr3O9jT8a.jpg", spotifyUrl: "https://open.spotify.com/search/mitski%20buffalo%20replaced" },
    { id: 8, title: "Melting Moment", artist: "Poison Girlfriend", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/382399-melting-moment-1024x1024-PA9uqvEs3EBfzZR18YtY5ZgZ7Z8B7H.webp", spotifyUrl: "https://open.spotify.com/search/poison%20girlfriend%20melting%20moment" },
    { id: 9, title: "Social Cell", artist: "Social Cell", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/puddle_of_mudd.jpg-5pomWULTEH2apZrYiQmB6S8ppZFReG.jpg", spotifyUrl: "https://open.spotify.com/search/social%20cell" },
    { id: 10, title: "Locust Abortion Technician", artist: "Butthole Surfers", song: "Pepper", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pepper.%20jpg-OoblIKXofiw2OPn4bdatE6jV1Dj2xG.jpg", spotifyUrl: "https://open.spotify.com/search/butthole%20surfers%20pepper" },
    { id: 11, title: "Debut", artist: "Bjork", song: "Army of Me", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bjork_debut%20.%20jpg-JQshSlsBIlNBrWme2bl8D2NaJejsFd.webp", spotifyUrl: "https://open.spotify.com/search/bjork%20army%20of%20me" },
    { id: 12, title: "How the Gods Chill", artist: "Cold World", song: "How the Gods Chill", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cold_world.jpg-8v66fQxcTuqjJPieX5dgDqOxznZkyU.webp", spotifyUrl: "https://open.spotify.com/search/cold%20world%20how%20the%20gods%20chill" },
  ]

  return (
    <div className="min-h-screen bg-[#008080] relative overflow-hidden pb-10 crt-effect">
      {/* Desktop Icons */}
      <div className="p-4 flex flex-col gap-2">
        <DesktopIcon
          icon="👤"
          label="Profile.exe"
          onClick={() => openWindow("profile")}
        />
        <DesktopIcon
          icon="📝"
          label="About Me"
          onClick={() => openWindow("about")}
        />
        <DesktopIcon
          icon="🎨"
          label="Art Gallery"
          onClick={() => openWindow("art")}
        />
        <DesktopIcon
          icon="💿"
          label="My Albums"
          onClick={() => openWindow("albums")}
        />
        <DesktopIcon
          icon="🔗"
          label="My Links"
          onClick={() => openWindow("links")}
        />
        <DesktopIcon
          icon="📖"
          label="Guestbook"
          onClick={() => openWindow("guestbook")}
        />
      </div>

      {/* Profile Window */}
      <Window
        title="Profile.exe"
        isOpen={windows.find((w) => w.id === "profile")?.isOpen || false}
        onClose={() => closeWindow("profile")}
        zIndex={windows.find((w) => w.id === "profile")?.zIndex || 1}
        onFocus={() => focusWindow("profile")}
        defaultPosition={{ x: 100, y: 80 }}
        defaultSize={{ width: 320, height: 400 }}
        icon="👤"
      >
        <div className="flex flex-col items-center gap-4 p-4">
          {/* Profile Picture */}
          <div className="win-inset p-1">
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/deez%20nuts-yq2aJvVPUCEOUFNPLmeCdipeJ6mwCU.jpg" 
              alt="Profile avatar"
              className="w-32 h-32 object-cover"
            />
          </div>

          {/* Username */}
          <div className="text-center">
            <h2 className="text-lg font-bold text-black">ulrurie</h2>
            <div className="win-inset p-2 mt-2 text-xs text-black italic leading-relaxed">
              <p>Everything had its own place</p>
              <p>And I wondered what</p>
              <p>space would I take</p>
            </div>
          </div>

          {/* Status */}
          <div className="win-inset w-full p-2">
            <div className="flex items-center gap-2 text-xs text-black">
              <span className="w-2 h-2 bg-green-500 rounded-full pulse-glow"></span>
              <span>Currently online</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-2 mt-2">
            <a
              href="https://www.instagram.com/ulrurie/"
              target="_blank"
              rel="noopener noreferrer"
              className="win-button flex items-center gap-1 text-xs"
            >
              <span>📷</span> Instagram
            </a>
            <a
              href="https://open.spotify.com/user/31d76oqxqqhuznusni6noz36dviu?si=d88b76edbd9b472b"
              target="_blank"
              rel="noopener noreferrer"
              className="win-button flex items-center gap-1 text-xs"
            >
              <span>🎵</span> Spotify
            </a>
          </div>
        </div>
      </Window>

      {/* About Me Window */}
      <Window
        title="About Me"
        isOpen={windows.find((w) => w.id === "about")?.isOpen || false}
        onClose={() => closeWindow("about")}
        zIndex={windows.find((w) => w.id === "about")?.zIndex || 1}
        onFocus={() => focusWindow("about")}
        defaultPosition={{ x: 200, y: 60 }}
        defaultSize={{ width: 520, height: 500 }}
        icon="📝"
      >
        <div className="p-2">
          <div className="win-inset p-2 mb-3">
            <p className="text-xs text-black text-center">
              random stuff i like
            </p>
          </div>

          {/* Meme Grid */}
          <div className="grid grid-cols-4 gap-2 max-h-[380px] overflow-y-auto pr-1">
            {aboutMeImages.map((img) => (
              <div
                key={img.id}
                className="win-inset aspect-square cursor-pointer hover:brightness-110 transition-all group relative overflow-hidden"
                onClick={() => setLightboxImage({ src: img.src, name: "" })}
              >
                <img 
                  src={img.src} 
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
              </div>
            ))}
          </div>

          <div className="win-inset p-2 mt-3">
            <p className="text-[10px] text-[#808080] text-center">
              Click to enlarge
            </p>
          </div>
        </div>
      </Window>

      {/* Art Gallery Window */}
      <Window
        title="Art Gallery"
        isOpen={windows.find((w) => w.id === "art")?.isOpen || false}
        onClose={() => closeWindow("art")}
        zIndex={windows.find((w) => w.id === "art")?.zIndex || 1}
        onFocus={() => focusWindow("art")}
        defaultPosition={{ x: 300, y: 100 }}
        defaultSize={{ width: 520, height: 480 }}
        icon="🎨"
      >
        <div className="p-2">
          <div className="flex items-center gap-2 mb-3 text-xs text-black">
            <span>📁</span>
            <span className="text-[#808080]">/home/ulrurie/art/</span>
          </div>

          {/* Art Grid */}
          <div className="grid grid-cols-4 gap-2 max-h-[350px] overflow-y-auto pr-1">
            {artImages.map((img) => (
              <div
                key={img.id}
                className="win-inset aspect-square cursor-pointer hover:brightness-110 transition-all group relative overflow-hidden"
                onClick={() => setLightboxImage({ src: img.src, name: img.name })}
              >
                <img 
                  src={img.src} 
                  alt={img.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
                {img.name && (
                  <div className="absolute bottom-0 left-0 right-0 bg-[#c0c0c0]/90 text-[8px] text-black px-1 py-[2px] truncate border-t border-[#808080]">
                    {img.name}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-3 text-xs">
            <span className="text-[#808080]">{artImages.length} items</span>
            <span className="text-[10px] text-[#808080]">Click to enlarge</span>
          </div>
        </div>
      </Window>

      {/* Albums Window */}
      <Window
        title="My Albums"
        isOpen={windows.find((w) => w.id === "albums")?.isOpen || false}
        onClose={() => closeWindow("albums")}
        zIndex={windows.find((w) => w.id === "albums")?.zIndex || 1}
        onFocus={() => focusWindow("albums")}
        defaultPosition={{ x: 150, y: 150 }}
        defaultSize={{ width: 500, height: 520 }}
        icon="💿"
      >
        <div className="p-4">
          <h3 className="text-sm font-bold text-black mb-4 text-center">
            🎧 Favorite Albums 🎧
          </h3>
          <AlbumStack albums={albums} />
          <p className="text-[10px] text-[#808080] mt-2 text-center">
            Click on album to play
          </p>
        </div>
      </Window>

      {/* Links Window */}
      <Window
        title="My Links"
        isOpen={windows.find((w) => w.id === "links")?.isOpen || false}
        onClose={() => closeWindow("links")}
        zIndex={windows.find((w) => w.id === "links")?.zIndex || 1}
        onFocus={() => focusWindow("links")}
        defaultPosition={{ x: 400, y: 200 }}
        defaultSize={{ width: 280, height: 300 }}
        icon="🔗"
      >
        <div className="p-3 flex flex-col gap-3">
          <a
            href="https://www.instagram.com/ulrurie/"
            target="_blank"
            rel="noopener noreferrer"
            className="win-button flex items-center gap-3 py-2 px-3 w-full text-left glitch"
          >
            <span className="text-xl">📷</span>
            <div>
              <div className="font-bold text-xs text-black">Instagram</div>
              <div className="text-[10px] text-[#808080]">@ulrurie</div>
            </div>
          </a>

          <a
            href="https://open.spotify.com/user/31d76oqxqqhuznusni6noz36dviu?si=d88b76edbd9b472b"
            target="_blank"
            rel="noopener noreferrer"
            className="win-button flex items-center gap-3 py-2 px-3 w-full text-left glitch"
          >
            <span className="text-xl">🎵</span>
            <div>
              <div className="font-bold text-xs text-black">Spotify</div>
              <div className="text-[10px] text-[#808080]">My Playlists</div>
            </div>
          </a>

          <div className="win-inset p-2 mt-2">
            <p className="text-[10px] text-black text-center italic">
              ✨ Thank you for visiting! ✨
            </p>
          </div>
        </div>
      </Window>

      {/* Guestbook Window */}
      <GuestbookWindow
        isOpen={windows.find((w) => w.id === "guestbook")?.isOpen || false}
        onClose={() => closeWindow("guestbook")}
        zIndex={windows.find((w) => w.id === "guestbook")?.zIndex || 1}
        onFocus={() => focusWindow("guestbook")}
      />

      {/* Start Menu */}
      {showStartMenu && (
        <div className="fixed bottom-8 left-0 win-window w-52 z-[9999] animate-window-open">
          <div className="bg-[#808080] w-6 absolute left-0 top-0 bottom-0 flex items-end pb-2">
            <span className="text-white text-xs font-bold transform -rotate-90 whitespace-nowrap origin-center translate-x-[-30px]">
              Windows 95
            </span>
          </div>
          <div className="ml-6">
            <button
              className="w-full text-left px-2 py-1 text-xs hover:bg-[#000080] hover:text-white flex items-center gap-2 text-black"
              onClick={() => openWindow("profile")}
            >
              <span>👤</span> Profile
            </button>
            <button
              className="w-full text-left px-2 py-1 text-xs hover:bg-[#000080] hover:text-white flex items-center gap-2 text-black"
              onClick={() => openWindow("about")}
            >
              <span>📝</span> About Me
            </button>
            <button
              className="w-full text-left px-2 py-1 text-xs hover:bg-[#000080] hover:text-white flex items-center gap-2 text-black"
              onClick={() => openWindow("art")}
            >
              <span>🎨</span> Art Gallery
            </button>
            <button
              className="w-full text-left px-2 py-1 text-xs hover:bg-[#000080] hover:text-white flex items-center gap-2 text-black"
              onClick={() => openWindow("albums")}
            >
              <span>💿</span> My Albums
            </button>
            <button
              className="w-full text-left px-2 py-1 text-xs hover:bg-[#000080] hover:text-white flex items-center gap-2 text-black"
              onClick={() => openWindow("links")}
            >
              <span>🔗</span> My Links
            </button>
            <div className="border-t border-[#808080] my-1" />
            <button
              className="w-full text-left px-2 py-1 text-xs hover:bg-[#000080] hover:text-white flex items-center gap-2 text-black"
              onClick={() => openWindow("guestbook")}
            >
              <span>📖</span> Guestbook
            </button>
            <div className="border-t border-[#808080] my-1" />
            <button className="w-full text-left px-2 py-1 text-xs hover:bg-[#000080] hover:text-white flex items-center gap-2 text-black">
              <span>🔌</span> Shut Down...
            </button>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <Taskbar
        onStartClick={() => setShowStartMenu(!showStartMenu)}
        openWindows={openWindows.map((w) => ({
          id: w.id,
          title: w.title,
          icon: w.icon,
        }))}
      />

      {/* Click outside to close start menu */}
      {showStartMenu && (
        <div
          className="fixed inset-0 z-[9997]"
          onClick={() => setShowStartMenu(false)}
        />
      )}

      {/* Decorative Elements */}
      <div className="fixed bottom-12 right-4 text-white text-[10px] opacity-50">
        <div className="animate-float">
          ⭐ Welcome to my page ⭐
        </div>
      </div>

      {/* Animated Star */}
      <div className="fixed top-20 right-20 text-2xl animate-spin-slow opacity-30">
        ✨
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/80 z-[10000] flex items-center justify-center p-8 cursor-pointer"
          onClick={() => setLightboxImage(null)}
        >
          <div className="win-window max-w-[90vw] max-h-[90vh] animate-window-open" onClick={(e) => e.stopPropagation()}>
            <div className="win-title-bar flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span>🖼️</span>
                <span className="text-sm">{lightboxImage.name}</span>
              </div>
              <button
                onClick={() => setLightboxImage(null)}
                className="win-button w-4 h-4 flex items-center justify-center text-xs font-bold leading-none"
              >
                ×
              </button>
            </div>
            <div className="p-2 bg-[#c0c0c0]">
              <div className="win-inset p-1">
                <img 
                  src={lightboxImage.src} 
                  alt={lightboxImage.name}
                  className="max-w-full max-h-[70vh] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
