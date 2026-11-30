import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Button from "@/components/ui/Button";
import { EMAIL_HREF } from "@/constants/index";

const EMAIL = EMAIL_HREF.replace("mailto:", "");

const socials = [
  { label: "GitHub", href: "https://github.com/Hfanes", icon: <FaGithub /> },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hugofanes/",
    icon: <FaLinkedin />,
  },
  { label: "X", href: "https://x.com/hfa_dev", icon: <FaXTwitter /> },
];

// Contact and footer in one band that closes every page.
// id="contact" is the target of the "Contact" nav link.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 sm:mt-32">
      <section id="contact" className="border-t border-zinc-300 dark:border-zinc-700">
        <div className="max-w-6xl mx-auto c-space py-16 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Let&apos;s <span className="text-accentYellow">talk!</span>
            </h2>
            <p className="mt-4 max-w-md text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Have a role, a question, or just want to say hello? Write to me
              and I&apos;ll get back to you soon.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2">
            <a
              href={EMAIL_HREF}
              className="default-cursor break-all border-b-2 border-accentYellow text-lg font-bold hover:text-brightPurple transition-colors"
            >
              {EMAIL}
            </a>
            <div className="-ml-4 flex flex-wrap">
              <Button
                href={EMAIL_HREF}
                fillColor="bg-brightPurple"
                bgColor="bg-accentYellow"
              >
                Send an email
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
            <ul className="flex flex-wrap gap-3 default-cursor">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${social.label} profile`}
                    className="flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-sm hover:border-accentYellow transition-colors"
                  >
                    {social.icon}
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* Extra bottom space on phones so the scroll-to-top button doesn't cover it. */}
      <p className="pt-6 pb-24 sm:pb-6 text-center text-xs">
        Copyright © {year}{" "}
        <span className="text-accentYellow font-bold">hfa</span> | All rights
        reserved.
      </p>
    </footer>
  );
}
