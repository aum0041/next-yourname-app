import { 
  FaReact, 
  FaNodeJs, 
  FaFigma, 
  FaHtml5, 
  FaCss3Alt, 
  FaJsSquare,
  FaGithub 
} from 'react-icons/fa'; 
import { SiTailwindcss, SiNextdotjs } from 'react-icons/si'; 

export default function SkillsPage() {
  const skills = [
    { name: "React", percent: "60%", icon: FaReact, color: "text-[#61DAFB]" },
    { name: "Next.js", percent: "70%", icon: SiNextdotjs, color: "text-white" },
    { name: "Tailwind", percent: "90%", icon: SiTailwindcss, color: "text-[#38B2AC]" },
    { name: "Node.js", percent: "50%", icon: FaNodeJs, color: "text-[#68A063]" },
    { name: "Figma", percent: "80%", icon: FaFigma, color: "text-[#F24E1E]" },
    { name: "JavaScript", percent: "75%", icon: FaJsSquare, color: "text-[#F7DF1E]" },
    { name: "GitHub", percent: "85%", icon: FaGithub, color: "text-white" },
    { name: "HTML5", percent: "95%", icon: FaHtml5, color: "text-[#E34F26]" },
    { name: "CSS3", percent: "85%", icon: FaCss3Alt, color: "text-[#1572B6]" },
  ];

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-4xl font-bold tracking-tight">
        My <span className="text-[#FF5C00]">Skills</span>
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <div key={skill.name} className="flex flex-col items-center gap-5 group">
              
              <div className="w-28 h-28 rounded-full border border-gray-800 flex flex-col items-center justify-center gap-1 group-hover:border-[#FF5C00] transition-all duration-300 shadow-lg hover:-translate-y-1 p-2">
                
                <Icon className={`text-4xl ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                
                <span className="text-xl font-bold text-white group-hover:text-[#FF5C00] transition-colors">
                  {skill.percent}
                </span>
              </div>
              
              <p className="text-gray-400 font-medium group-hover:text-white transition-colors text-sm tracking-wide">
                {skill.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}