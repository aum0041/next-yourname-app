export default function EducationPage() {
  const experiences = [
    {
      year: "2025 - Present",
      title: "UI/UX Designer",
      subTitle: "Freelance",
      description: "Fullstack Web Developer",
      subDescription: "Freelance",
    },
    {
      year: "2022 - 2025",
      title: "Bachelor Degree in Technology Digital and Innovation",
      subTitle: "Southeast Asia University",
    },
    {
      year: "2015 - 2022",
      title: "High school",
      subTitle: "Nuannoradit School",
    },
  ];

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-4xl font-bold">
        Education & <span className="text-[#FF5C00]">Experience</span>
      </h1>

      <div className="relative flex flex-col gap-10 ml-4">
        <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-[#FF5C00]/30" />

        {experiences.map((item, index) => (
          <div key={index} className="relative pl-10 group">
            <div className="absolute left-0 top-2 w-4 h-4 rounded-full border-2 border-[#FF5C00] bg-[#0F0F0F] group-hover:bg-[#FF5C00] transition-colors duration-300" />
            
            <div className="flex flex-col gap-1">
              <span className="text-[#FF5C00] text-sm font-medium">
                {item.year}
              </span>
                          
              <h2 className="text-white text-xl font-bold">
                {item.title}
              </h2>
              
              <p className="text-gray-500 text-sm">
                {item.subTitle}
              </p>

              {item.description && (
                <div className="mt-2">
                  <h3 className="text-white text-lg font-bold leading-tight">
                    {item.description}
                  </h3>
                  <p className="text-gray-500 text-sm italic">
                    {item.subDescription}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}