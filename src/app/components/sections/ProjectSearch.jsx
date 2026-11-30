"use client";
import { useState } from "react";
import { BiGitRepoForked } from "react-icons/bi";
import { HiOutlineArrowNarrowRight, HiOutlineSearch } from "react-icons/hi";
import Link from "next/link";
import { myProjects } from "@/constants/index";
import ProjectCard from "@/components/ui/ProjectCard";

// Only the search needs the browser (useState), so only this part is a client
// component. The page around it stays a server component and can export metadata.
export default function ProjectSearch() {
  const [query, setQuery] = useState("");

  const filteredProjects = myProjects.filter((project) =>
    project.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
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
          aria-label="Search projects"
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <BiGitRepoForked />
          {myProjects.length} repositories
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
    </>
  );
}
