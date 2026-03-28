"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react'; 

export default function ProfileCard() {
  const [hoveredSocial, setHoveredSocial] = useState("");

  const socialLinks = [
    { name: "Facebook", label: "FB", href: "https://www.facebook.com/" },
    { name: "X (Twitter)", label: "X", href: "https://x.com/home" },
    { name: "Instagram", label: "IG", href: "https://www.instagram.com/" },
    { name: "LinkedIn", label: "IN", href: "https://www.linkedin.com/feed/" },
    { name: "GitHub", label: "G", href: "https://github.com/" },
  ];

  return (
    <aside className="w-[340px] bg-[#1A1A1A] rounded-[32px] p-8 border border-white/5 flex flex-col items-center h-fit shadow-2xl relative">

      <div className="text-green-500 text-sm self-start mb-6 font-large">Pongsuwan</div>

      <div className="w-48 h-48 rounded-[32px] overflow-hidden mb-6 border border-white/10 relative shadow-inner">
        <Image 
          src="/profile.png.jpg" 
          alt="Profile Picture" 
          fill 
          className="object-cover"
          priority
        />
      </div>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">STU ID: 6652C10013</h2>
        <p className="text-gray-500 text-sm mt-1 uppercase tracking-widest font-semibold">Fullstack Web Developer</p>
      </div>

      <div className="flex flex-col items-center gap-4 mb-10 w-full relative">
        
        <div className={`absolute bottom-full mb-3 px-4 py-2 bg-[#FF5C00] text-black text-xs font-bold rounded-lg transition-all duration-300 transform ${hoveredSocial ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}>
          {hoveredSocial}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-x-[6px] border-t-[6px] border-x-transparent border-t-[#FF5C00]"></div>
        </div>

        <div className="flex gap-3">
          {socialLinks.map((social) => (
            <Link 
              key={social.name}
              href={social.href}
              target="_blank" 
              rel="noopener noreferrer" 
              onMouseEnter={() => setHoveredSocial(social.name)} 
              onMouseLeave={() => setHoveredSocial("")} 
              className="w-11 h-11 rounded-full border border-gray-700 flex items-center justify-center text-xs text-gray-400 font-bold hover:border-[#FF5C00] hover:text-[#FF5C00] transition-all duration-300 hover:-translate-y-1"
            >
              {social.label}
            </Link>
          ))}
        </div>
      </div>

      <button className="w-full bg-[#FF5C00] hover:bg-orange-600 text-black font-extrabold py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-orange-900/20 text-lg uppercase tracking-wider">
        Hire Me !
      </button>
    </aside>
  );
}