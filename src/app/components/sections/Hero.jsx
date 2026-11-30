import Button from "@/components/ui/Button";
import RotatingGreeting from "@/components/ui/RotatingGreeting";
import Image from "next/image";
import { EMAIL_HREF } from "@/constants/index";

export default function Hero() {
  return (
    <section
      id="/"
      className="c-space min-h-screen w-full flex flex-col items-center justify-center pt-24 lg:pt-0"
    >
      <div className="flex flex-col items-center gap-y-10 w-full">
        <Image
          src="/images/yellow_hfa.webp"
          alt="hfa logo"
          width={168}
          height={168}
          priority
          className="w-42 h-42 aspect-auto"
        />
        <h1 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold">
          <RotatingGreeting />
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-3xl xl:text-4xl mt-[-20px]">
          I&apos;m Hugo
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-center max-w-2xl">
          Full-Stack Developer passionate about creating products and bringing
          ideas to life through code.
        </p>
        <div className="flex gap-0">
          <Button
            href={EMAIL_HREF}
            fillColor="bg-brightPurple"
            bgColor="bg-accentYellow"
          >
            Contact Me!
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
