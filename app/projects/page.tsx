import Image from 'next/image';

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-4xl font-bold">
        Featured <span className="text-[#FF5C00]">Projects</span>
      </h1>

      <div className="bg-[#1A1A1A] rounded-[32px] p-8 border border-white/5 flex flex-col gap-6">
        <div>
          <h2 className="text-xl font-bold text-white">Manage Task App - fullstack web development</h2>
          <p className="text-gray-400 text-sm mt-2">
            Heavily used project build with next.js, tailwindcss and prisma. 
            Watch the video to see the responsive landing page in action!
          </p>
        </div>

        <div className="relative w-full aspect-video bg-white rounded-xl overflow-hidden flex items-center justify-center group">
          <div className="flex flex-col items-center gap-4">
             <div className="w-16 h-16 bg-[#FF5C00] rounded-xl flex items-center justify-center text-white text-2xl">
                🚀
             </div>
             <p className="text-gray-400 text-xs">Preview Project Image</p>
          </div>
          
          <div className="absolute bottom-6 w-full px-10">
            <button className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white py-3 rounded-lg font-bold transition-all shadow-lg">
               View Project
            </button>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-2">
          <div className="w-2 h-2 rounded-full bg-gray-600"></div>
          <div className="w-6 h-2 rounded-full bg-[#FF5C00]"></div>
          <div className="w-2 h-2 rounded-full bg-gray-600"></div>
        </div>
      </div>
    </div>
  );
}