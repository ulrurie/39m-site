"use client"

import { useState } from "react"

interface Album {
  id: number
  title: string
  artist: string
  song?: string
  image: string
  spotifyUrl?: string
}

interface AlbumStackProps {
  albums: Album[]
}

export default function AlbumStack({ albums }: AlbumStackProps) {
  const [hoveredAlbum, setHoveredAlbum] = useState<number | null>(null)
  const rotations = [-5, 3, -2, 6, -4, 2, -6, 4, -3, 5, -1, 3]
  
  return (
    <div className="relative">
      <div className="flex flex-wrap gap-4 justify-center pb-4">
        {albums.map((album, index) => (
          <a
            key={album.id}
            href={album.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group cursor-pointer z-10 hover:z-50 block"
            style={{
              transform: `rotate(${rotations[index % rotations.length]}deg)`,
            }}
            onMouseEnter={() => setHoveredAlbum(album.id)}
            onMouseLeave={() => setHoveredAlbum(null)}
          >
            <div
              className="w-20 h-20 rounded-full win-inset overflow-hidden transition-all duration-300 group-hover:scale-150"
              style={{
                boxShadow: "3px 3px 0 rgba(0,0,0,0.4)",
              }}
            >
              {album.image ? (
                <img 
                  src={album.image} 
                  alt={`${album.title} by ${album.artist}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#808080] to-[#404040] flex items-center justify-center">
                  <span className="text-2xl">💿</span>
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-5 h-5 rounded-full bg-[#c0c0c0]/70 border-2 border-[#808080]/50" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                <span className="text-white text-lg">&#9658;</span>
              </div>
            </div>
          </a>
        ))}
      </div>
      
      {/* Tooltip */}
      <div className="h-14 flex items-center justify-center">
        {hoveredAlbum && (
          <div className="bg-[#ffffcc] border-2 border-black px-3 py-2 text-center shadow-lg animate-fade-in">
            <div className="text-xs font-bold text-black">
              {albums.find(a => a.id === hoveredAlbum)?.song || albums.find(a => a.id === hoveredAlbum)?.title}
            </div>
            <div className="text-[10px] text-[#606060]">
              {albums.find(a => a.id === hoveredAlbum)?.artist}
            </div>
            <div className="text-[9px] text-[#1DB954] mt-1">
              Click to open in Spotify
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
