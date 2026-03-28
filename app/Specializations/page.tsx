import { HiCode } from "react-icons/hi"; 
import { FiGlobe, FiPenTool } from "react-icons/fi"; 

export default function SpecializationPage() {
  const specs = [
    {
      title: "Front end-developer",
      desc: "Front-end is where I weave code and creativity to shape captivating and user-centric digital experiences.",
      icon: <HiCode />,
    },
    {
      title: "UI/UX Designer",
      desc: "UI/UX design is my palette for blending art and user psychology into seamless and delightful interactions.",
      icon: <FiGlobe />,
    },
    {
      title: "Graphic designer",
      desc: "As a graphic designer, I transform ideas into visually striking and impactful designs.",
      icon: <FiPenTool />,
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-4xl font-bold">
        My <span className="text-[#FF5C00]">Specializations</span>
      </h1>

      <div className="flex flex-col gap-6">
        {specs.map((item, index) => (
          <div
            key={index}
            className="group relative bg-transparent border border-gray-800 rounded-[24px] p-8 hover:border-[#FF5C00] transition-all duration-300"
          >
            <div className="flex justify-between items-start">
              <div className="flex flex-col gap-2">
                <h2 className="text-white text-xl font-bold group-hover:text-[#FF5C00] transition-colors">
                  {item.title}
                </h2>
                <p className="text-gray-500 text-sm max-w-xl leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="text-[#FF5C00] text-2xl">
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}