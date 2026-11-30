import Button from "@/components/ui/Button";
import RotatingGreeting from "@/components/ui/RotatingGreeting";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="/"
      className="c-space min-h-screen w-full flex flex-col items-center justify-center"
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
          <Button fillColor="bg-brightPurple" bgColor="bg-accentYellow">
            <a
              href="&#109;&#97;&#105;&#108;&#116;&#111;&#58;&#97;&#110;&#101;&#115;&#102;&#104;&#64;&#103;&#109;&#97;&#105;&#108;&#46;&#99;&#111;&#109;&#10;"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send me an email"
            >
              Contact Me!
            </a>
          </Button>
          <Button fillColor="bg-accentYellow" bgColor="bg-brightPurple">
            <a
              href="/Hugo_Anes_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download my CV"
            >
              Download CV
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
