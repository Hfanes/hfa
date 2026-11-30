import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Hero from "@/components/sections/Hero";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div
      className="max-w-6xl mx-auto c-space
     transition-colors"
    >
      <main className="flex flex-col gap-24 sm:gap-32 items-center sm:items-start">
        <Hero />
        <About />
        <Projects />
      </main>
    </div>
  );
}
