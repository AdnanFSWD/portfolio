import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiRedux, SiMaterialui, SiTestinglibrary, SiJest, SiPython } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "React.js", icon: <FaReact size={40} className="text-blue-500" /> },
    { name: "Next.js", icon: <SiNextdotjs size={40} /> },
    { name: "JavaScript (ES6+)", icon: <SiTypescript size={40} className="text-yellow-500" /> },
    { name: "TypeScript", icon: <SiTypescript size={40} className="text-blue-600" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={40} className="text-sky-500" /> },
    // { name: "Material UI", icon: <SiMaterialui size={40} className="text-indigo-500" /> },
    { name: "Redux", icon: <SiRedux size={40} className="text-purple-600" /> },
    { name: "React Hooks", icon: <FaReact size={40} className="text-cyan-500" /> },
    { name: "Unit Testing (Jest)", icon: <SiJest size={40} className="text-red-500" /> },
    { name: "RTL (React Testing Library)", icon: <SiTestinglibrary size={40} className="text-orange-500" /> },
    { name: "Python (Basics)", icon: <SiPython size={40} className="text-green-600" /> },
    { name: "Git / GitHub", icon: <FaGitAlt size={40} className="text-orange-600" /> },
  ];

  return (
    <section id="skills" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center justify-center p-4 bg-gray-50 shadow-md rounded-xl hover:shadow-lg transition"
            >
              {skill.icon}
              <p className="mt-3 text-gray-700 font-medium">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
