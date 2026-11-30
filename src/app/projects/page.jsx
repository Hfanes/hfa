"use client";
import { useState } from "react";
import { BiGitRepoForked } from "react-icons/bi";
import { HiOutlineArrowNarrowRight, HiOutlineSearch } from "react-icons/hi";
import Link from "next/link";
import { myProjects } from "@/constants/index";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const projectsNumber = myProjects.length;

  const filteredProjects = myProjects.filter((project) =>
    project.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section
      className="max-w-4xl mx-auto c-space
     transition-colors"
    >
      <div className="c-space mt-30 sm:mt-20 w-full flex flex-col gap-4 justify-center">
        <h3>
          <span className="text-brightPurple">/ </span>
          my projects
        </h3>
        <div className="relative mb-2 flex items-center w-full">
          <HiOutlineSearch
            className="absolute left-3 pointer-events-none"
            size={18}
          />
          <input
            type="text"
            className="border w-full p-2 pl-10
             focus:outline-none focus:ring-1 focus:ring-accentYellow transition-colors"
            placeholder="Search projects..."
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <BiGitRepoForked />
            {projectsNumber} repositories
          </div>
          <Link
            href="https://github.com/Hfanes"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors cursor-pointer default-cursor hover:font-bold"
          >
            <span className="group-hover:scale-102">View on my github</span>
            <span className="transform transition-transform duration-200 group-hover:translate-x-0.5">
              <HiOutlineArrowNarrowRight />
            </span>
          </Link>
        </div>
        {filteredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
