import { XIcon } from "@heroicons/react/outline";
import { Link } from "react-scroll";
import BrandLogo from "../shared/BrandLogo";

const ITEMS = [
  { label: "Home", to: "home" },
  { label: "About", to: "about" },
  { label: "Experience", to: "experience" },
  { label: "Projects", to: "my-work" },
  { label: "Contact", to: "contact" },
];

function MobileMenu({ setOpenMenu }) {
  return (
    <div className="bg-white fixed top-0 left-0 min-h-screen min-w-full z-50 py-6 px-6 overflow-hidden">
      <div className="flex items-center justify-between mb-10">
        <BrandLogo />
        <button
          type="button"
          onClick={() => setOpenMenu(false)}
          aria-label="Close menu"
        >
          <XIcon className="w-7 h-7 text-lochmara-500" />
        </button>
      </div>
      <ul className="space-y-4 text-gray-800">
        {ITEMS.map((item) => (
          <li key={item.to}>
            <Link
              activeClass="text-lochmara-500"
              to={item.to}
              spy={true}
              smooth={true}
              offset={-70}
              onClick={() => setOpenMenu(false)}
              duration={500}
              className="block text-lg font-medium text-gray-700 hover:text-lochmara-500 cursor-pointer"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MobileMenu;
