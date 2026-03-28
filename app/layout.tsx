"use client";
import "./globals.css";
import ProfileCard from "../components/ProfileCard";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  FiHome,    
  FiUser,    
  FiBookOpen, 
  FiGrid,    
  FiZap,     
  FiFolder, 
  FiMail    
} from 'react-icons/fi';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const getIconClass = (path: string) => {
    return pathname === path 
      ? "text-[#FF5C00] text-2xl transition-all duration-300 scale-125" 
      : "text-gray-600 text-2xl hover:text-white transition-all duration-300";
  };

  return (
    <html lang="en">
      <body className="bg-[#0F0F0F] text-white antialiased font-sans">
        <div className="min-h-screen flex items-center justify-center p-4 md:p-10">
          <div className="max-w-[1200px] w-full flex flex-col md:flex-row gap-6">
            
            <div className="shrink-0">
              <ProfileCard />
            </div>

            <main className="flex-1 bg-[#1A1A1A]/30 rounded-[32px] p-8 md:p-12 border border-white/5 min-h-[600px] backdrop-blur-sm">
              {children}
            </main>

            <nav className="w-full md:w-16 bg-[#1A1A1A] rounded-full py-6 md:py-10 flex flex-row md:flex-col items-center justify-center gap-8 border border-white/10 h-fit self-center shadow-2xl px-4 md:px-0">
               
               <Link href="/" title="Home">
                  <FiHome className={getIconClass('/')} />
               </Link>

               <Link href="/aboutme" title="About">
                  <FiUser className={getIconClass('/aboutme')} />
               </Link>

               <Link href="/education" title="Education">
                  <FiBookOpen className={getIconClass('/education')} />
               </Link>

               <Link href="/Specializations" title="Specializations">
                  <FiGrid className={getIconClass('/Specializations')} />
               </Link>

               <Link href="/skills" title="Skills">
                  <FiZap className={getIconClass('/skills')} />
               </Link>

               <Link href="/projects" title="Projects">
                  <FiFolder className={getIconClass('/projects')} />
               </Link>

               <Link href="/contactme" title="Contact">
                  <FiMail className={getIconClass('/contactme')} />
               </Link>

            </nav>

          </div>
        </div>
      </body>
    </html>
  );
}