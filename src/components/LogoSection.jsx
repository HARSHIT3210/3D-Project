import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaCss3Alt,
  FaHtml5,
  FaGitAlt,
  FaAws,
  FaDocker,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiPostgresql,
  SiFirebase,
} from "react-icons/si";

const skillImages = [
  { name: "React", icon: <FaReact className="text-blue-400" /> },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-black dark:text-white" />,
  },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
  { name: "Python", icon: <FaPython className="text-yellow-500" /> },
  { name: "Java", icon: <FaJava className="text-red-600" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-500" /> },
  { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
  { name: "AWS", icon: <FaAws className="text-yellow-400" /> },
  { name: "Docker", icon: <FaDocker className="text-blue-500" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-700" /> },
  { name: "Firebase", icon: <SiFirebase className="text-yellow-400" /> },
];

const LogoIcon = ({ icon, name }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      <div className="text-4xl">{icon}</div>
      <p className="text-sm font-medium text-center text-gray-800 dark:text-gray-200">
        {name}
      </p>
    </div>
  );
};

export default function LogoShowcase() {
  return (
    <div className="relative my-bg">
      <div className="absolute h-dvh w-dvw top-0 left-0 z-10">
        <img
          src="/images/bg.png"
          alt="background stars"
          className="object-cover w-full h-full opacity-80"
        />
      </div>
      {/* First row */}
      <div className="marquee h-52">
        <div className="marquee-box md:gap-12 gap-8">
          {skillImages.map((skill, index) => (
            <LogoIcon key={index} icon={skill.icon} name={skill.name} />
          ))}
          {skillImages.map((skill, index) => (
            <LogoIcon key={index} icon={skill.icon} name={skill.name} />
          ))}
        </div>
      </div>
    </div>
  );
}
