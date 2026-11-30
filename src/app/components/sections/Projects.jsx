import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import Link from "next/link";
import { myProjects } from "@/constants/index";
import ProjectCard from "@/components/ui/ProjectCard";

const displayedProjects = myProjects.filter((project) => project.display);

export default function Projects() {
  return (
    <section
      id="projects"
      className="c-space mt-10 w-full"
      data-cursor-color="bg-brightPurple"
    >
      <div className="flex flex-col gap-6 text-start">
        <div className="flex justify-between">
          <h3 className="font-bold text-xl sm:text-2xl">
            <span className="text-accentYellow">/ </span>
            projects
          </h3>
          <Link
            href="/projects"
            className="group flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors cursor-pointer default-cursor hover:underline underline-offset-4 hover:font-bold"
          >
            <span className="group-hover:scale-102">All projects</span>
            <span className="transform transition-transform duration-200 group-hover:translate-x-0.5">
              <HiOutlineArrowNarrowRight />
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {displayedProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              compact
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
