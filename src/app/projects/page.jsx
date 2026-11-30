import ProjectSearch from "@/components/sections/ProjectSearch";

const title = "Projects | hfa";
const description =
  "Full-stack projects by Hugo Anes: web apps, APIs and tools built with React, Next.js, Spring Boot and more.";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: "/projects",
  },
  // openGraph is replaced as a whole (not merged with layout.js), so the image
  // has to be repeated here.
  openGraph: {
    title,
    description,
    url: "/projects",
    images: [
      {
        url: "https://www.hfanes.com/images/hfa_open.png",
        width: 1200,
        height: 630,
        alt: "hfa Portfolio Preview",
      },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <section
      className="max-w-4xl mx-auto c-space
     transition-colors"
    >
      <div className="c-space mt-30 sm:mt-20 w-full flex flex-col gap-4 justify-center">
        <h1 className="section-title">
          <span className="text-brightPurple">/ </span>
          my projects
        </h1>
        <ProjectSearch />
      </div>
    </section>
  );
}
