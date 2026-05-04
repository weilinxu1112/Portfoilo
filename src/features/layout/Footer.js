import { MailIcon, ExternalLinkIcon } from "@heroicons/react/outline";
import { Link } from "react-scroll";
import BrandLogo from "../shared/BrandLogo";
import { socialIcons, contactInfo } from "data/data";

const QUICK_LINKS = [
  { label: "Home", to: "home" },
  { label: "About", to: "about" },
  { label: "Experience", to: "experience" },
  { label: "Projects", to: "my-work" },
  { label: "Contact", to: "contact" },
];

const RESOURCES = [
  { label: "Resume", href: "/Wang_Wang_Zhang_Resume.pdf" },
  { label: "Curriculum Vitae", href: "/Wang_Wang_Zhang_Resume.pdf" },
  {
    label: "GitHub",
    href:
      socialIcons.find((s) => s.text === "GitHub")?.url ||
      "https://github.com/",
  },
];

function Footer() {
  return (
    <footer className="bg-[#f5f5f5] border-t border-gray-200">
      <div className="xl:container mx-auto py-12 px-6 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <BrandLogo />
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              From full-stack apps to DevOps pipelines and applied AI research,
              I bridge design, code, and data to deliver technology that
              matters.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 text-sm">Quick Links</h4>
            <ul className="mt-3 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    className="text-sm text-gray-600 hover:text-lochmara-500 cursor-pointer"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 text-sm">Resources</h4>
            <ul className="mt-3 space-y-2">
              {RESOURCES.map((res) => (
                <li key={res.label}>
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-lochmara-500"
                  >
                    {res.label}
                    <ExternalLinkIcon className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 text-sm">
              Get in Touch
            </h4>
            <a
              href={`mailto:${contactInfo.email}`}
              className="mt-3 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-lochmara-500"
            >
              <MailIcon className="w-4 h-4" />
              {contactInfo.email}
            </a>
            <div className="mt-4 flex gap-2">
              {socialIcons.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.text}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-gray-200 bg-white hover:border-lochmara-500 transition-colors"
                >
                  <img
                    src={s.image}
                    alt={s.alt}
                    width="14px"
                    height="14px"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-600">
            &copy; 2026 Wang Wang Zhang. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
