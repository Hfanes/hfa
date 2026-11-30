import { FaReact, FaJava, FaPython } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { TbBrandCSharp } from "react-icons/tb";
import { DiMsqlServer } from "react-icons/di";
import { SiPostgresql, SiDotnet } from "react-icons/si";
import { BiLogoSpringBoot } from "react-icons/bi";
import Image from "next/image";

// Grouped by layer. Same items and icons as before, only reorganised.
const techGroups = [
  {
    label: "frontend",
    items: [
      { label: "React", icon: <FaReact /> },
      { label: "Javascript", icon: <IoLogoJavascript /> },
    ],
  },
  {
    label: "backend",
    items: [
      { label: "Java", icon: <FaJava /> },
      { label: "Spring Boot", icon: <BiLogoSpringBoot /> },
      { label: "C#", icon: <TbBrandCSharp /> },
      { label: ".NET", icon: <SiDotnet /> },
      { label: "Python", icon: <FaPython /> },
    ],
  },
  {
    label: "data",
    items: [
      { label: "PostgreSQL", icon: <SiPostgresql /> },
      { label: "MS SQL", icon: <DiMsqlServer /> },
    ],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="c-space w-full"
      data-cursor-color="bg-deepPurple"
    >
      <div className="flex flex-col gap-4 text-start ">
        <h2 className="font-bold text-xl sm:text-2xl">
          <span className="text-brightPurple">/ </span>
          about me
        </h2>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mt-4 w-full">
          <div className="flex-1 space-y-4 text-sm sm:text-lg">
            <p>
              I&apos;m a full-stack developer from Portugal, actively seeking
              full-time opportunities. I enjoy working across the stack and love
              building functional, user-friendly applications that solve real
              problems.
            </p>
            <p>
              I hold a Master&apos;s degree in Computer Science from the University
              of Trás-os-Montes e Alto Douro. While I&apos;m still exploring which
              area to specialize in long term, I&apos;m passionate about continuous
              learning and thrive in collaborative environments.
            </p>
          </div>
          <div className="hidden md:flex flex-shrink-0 mb-6 md:mb-0 md:mr-8 justify-center w-full md:w-auto">
            <Image
              src="/images/me.webp"
              alt="Portrait of Hugo Anes"
              width={160}
              height={160}
              className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-lg"
            />
          </div>
        </div>
        <h3 className="text-lg mt-8 text-start">
          <span className="text-brightPurple">/ </span>
          Tech Stack:
        </h3>
        <dl className="w-full">
          {techGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-2 sm:grid-cols-[120px_1fr] sm:items-center border-b border-zinc-300 dark:border-zinc-700 py-3"
            >
              <dt className="font-bold text-brightPurple">{group.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 border-2 border-whitetheme px-2 py-1 text-sm font-semibold"
                  >
                    {item.icon}
                    {item.label}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
