import { useState } from "react";
import NextLink from "next/link";
import { Link } from "react-scroll";
import { DocumentIcon, MailIcon, MenuIcon } from "@heroicons/react/outline";
import MobileMenu from "./MobileMenu";
import BrandLogo from "../shared/BrandLogo";
import { contactInfo, heroData } from "data/data";

const NAV_ITEMS = [
  { label: "Home", to: "home" },
  { label: "About", to: "about" },
  { label: "Experience", to: "experience" },
  { label: "Projects", to: "my-work" },
  { label: "Contact", to: "contact" },
];

function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="bg-[#f5f5f5]/90 backdrop-blur py-4 sticky top-0 z-50 border-b border-gray-200">
      <nav className="flex items-center justify-between xl:container px-6 sm:px-10 lg:px-20 mx-auto">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="block lg:hidden cursor-pointer"
            onClick={() => setOpenMenu(true)}
            aria-label="Open menu"
          >
            <MenuIcon className="w-5 h-5 text-lochmara-500" />
          </button>
          <NextLink href="/">
            <a aria-label={heroData.name}>
              <BrandLogo />
            </a>
          </NextLink>
        </div>

        <ul className="hidden lg:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <Link
                activeClass="bg-lochmara-100 text-lochmara-500"
                to={item.to}
                spy={true}
                smooth={true}
                hashSpy={true}
                offset={-70}
                duration={500}
                className="text-gray-700 text-sm font-medium px-4 py-1.5 rounded-full hover:text-lochmara-500 cursor-pointer block"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={heroData.cvUrl}
            rel="noopener"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-gray-700 hover:text-lochmara-500"
          >
            <DocumentIcon className="h-4 w-4" />
            Resume
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            rel="noopener"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-lochmara-500 hover:bg-lochmara-700 text-sm font-semibold text-white shadow-sm transition-colors"
          >
            <MailIcon className="h-4 w-4" />
            Let's Talk
          </a>
        </div>
      </nav>
      {openMenu && <MobileMenu openMenu={openMenu} setOpenMenu={setOpenMenu} />}
    </header>
  );
}

export default Header;
