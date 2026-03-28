export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-[#FF5C00] uppercase tracking-widest text-sm font-bold">Lets Work Together !</p>
      <h1 className="text-5xl md:text-6xl font-bold leading-tight">
        Hi From <span className="text-[#FF5C00]">Yourname</span> , <br />
        Interactive Designer & Fullstack Web Developer
      </h1>
      <p className="text-gray-400 max-w-lg leading-relaxed">
        I am a passionate web developer focused on creating clean and user-friendly experiences.
      </p>
      
      <div className="flex gap-10 mt-10">
        <div>
          <h2 className="text-[#FF5C00] text-4xl font-bold">3 +</h2>
          <p className="text-xs text-gray-500 uppercase mt-1">Years of <br/> Experience</p>
        </div>
        <div>
          <h2 className="text-[#FF5C00] text-4xl font-bold">14 +</h2>
          <p className="text-xs text-gray-500 uppercase mt-1">Projects <br/> Completed</p>
        </div>
      </div>
    </div>
  );
}