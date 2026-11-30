import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { HiOutlineArrowTrendingUp } from "react-icons/hi2";

export default function ProjectCard({
  project,
  compact = false,
  sizes = "(min-width: 896px) 896px, 100vw",
}) {
  return (
    <div
      className={`relative flex flex-col justify-between border gap-4 p-5 bg-deepBlue text-accentYellow ${
        compact ? "min-h-[200px]" : ""
      }`}
    >
      {project.preview && (
        <div
          className={`relative mb-1 overflow-hidden border border-accentYellow/30 bg-black/20 ${
            compact ? "h-36" : "h-48"
          }`}
        >
          <Image
            src={project.preview}
            alt={`${project.title} preview`}
            fill
            sizes={sizes}
            className="object-cover object-top"
          />
        </div>
      )}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {project.logo && (
            <Image
              src={project.logo}
              alt={`${project.title} logo`}
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded object-contain"
            />
          )}
          {/* Title */}
          <a
            className="group inline-flex items-center gap-1 text-sm md:text-lg sm:text-2xl font-extrabold text-accentYellow hover:text-zinc-200 transition-colors cursor-pointer default-cursor"
            href={project.website || project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title}`}
          >
            <span className="group-hover:scale-102 transition-transform">
              {project.title}
            </span>
            <span className="transform transition-transform duration-200 group-hover:translate-x-0.5">
              <HiOutlineArrowTrendingUp />
            </span>
          </a>
        </div>
        {project.github && (
          <a
            className="shrink-0 default-cursor"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title} on GitHub`}
          >
            <FaGithub size={24} />
          </a>
        )}
      </div>

      {/* Description (centered if short) */}
      <div className="flex-grow flex items-center">
        <p className="text-zinc-400">{project.desc}</p>
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mt-auto pt-4 cursor-default default-cursor">
        {project.tech.map((tech) => (
          <div
            key={tech.name}
            className="flex items-center gap-2 px-2 py-1 rounded font-semibold text-sm bg-accentYellow text-deepBlue"
          >
            {tech.icon}
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
