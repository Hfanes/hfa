import Button from "@/components/ui/Button";
import RotatingGreeting from "@/components/ui/RotatingGreeting";
import Image from "next/image";
import { EMAIL_HREF } from "@/constants/index";

export default function Hero() {
  return (
    <section
      id="/"
      // Not full height: the start of About shows below the fold, so it is
      // clear the page keeps going.
      className="c-space w-full flex flex-col items-center pt-24 pb-8 lg:pt-16"
    >
      <div className="flex flex-col items-center gap-y-6 w-full text-center">
        <Image
          src="/images/yellow_hfa.webp"
          alt="hfa logo"
          width={112}
          height={112}
          priority
          className="w-28 h-28 aspect-auto"
        />
        {/* Availability first: it is what a recruiter looks for. */}
        <p className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 px-4 py-1 text-xs sm:text-sm">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-green-500 ring-3 ring-green-500/30"
          />
          Open to full-time roles · Portugal
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight">
          <RotatingGreeting /> I&apos;m Hugo.
        </h1>
        <p className="text-base sm:text-lg md:text-xl max-w-2xl text-zinc-600 dark:text-zinc-400">
          Full-Stack Developer passionate about creating products and bringing
          ideas to life through code.
        </p>
        <div className="flex gap-0">
          <Button
            href={EMAIL_HREF}
            fillColor="bg-brightPurple"
            bgColor="bg-accentYellow"
          >
            Contact me
          </Button>
          <Button
            href="/Hugo_Anes_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            fillColor="bg-accentYellow"
            bgColor="bg-brightPurple"
          >
            Download CV
          </Button>
        </div>
      </div>
    </section>
  );
}
