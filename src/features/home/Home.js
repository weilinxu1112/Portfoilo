import {
  ArrowDownIcon,
  DocumentDownloadIcon,
  MailIcon,
} from "@heroicons/react/outline";
import { Link } from "react-scroll";
import { heroData, heroStats, socialIcons } from "data/data";

function Home() {
  return (
    <section
      className="px-6 sm:px-10 lg:px-20 xl:container mx-auto py-12 md:py-20"
      id="home"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight">
          {heroData.name}
        </h1>
        <h2 className="mt-3 text-xl sm:text-2xl md:text-3xl font-bold text-lochmara-500">
          {heroData.role}
        </h2>
        <p className="mt-5 text-sm sm:text-base text-gray-600">
          {heroData.tagline}
        </p>
        <p className="mt-3 text-xs sm:text-sm text-gray-500">
          {heroData.affiliation}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="my-work"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
          >
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-lochmara-500 hover:bg-lochmara-700 text-white font-semibold text-sm px-5 py-2.5 shadow-sm transition-colors duration-200"
            >
              View My Work
              <ArrowDownIcon className="w-4 h-4" />
            </button>
          </Link>

          <a
            href={heroData.cvUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 hover:border-gray-300 text-gray-800 font-semibold text-sm px-5 py-2.5 shadow-sm transition-colors duration-200"
          >
            <DocumentDownloadIcon className="w-4 h-4" />
            Resume
          </a>

          <Link
            to="contact"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
          >
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 hover:border-gray-300 text-gray-800 font-semibold text-sm px-5 py-2.5 shadow-sm transition-colors duration-200"
            >
              <MailIcon className="w-4 h-4" />
              Contact
            </button>
          </Link>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          {socialIcons.map((icon) => (
            <a
              key={icon.id}
              href={icon.url}
              target="_blank"
              rel="noopener"
              aria-label={icon.text}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-gray-200 bg-white hover:border-lochmara-500 hover:text-lochmara-500 text-gray-500 transition-colors duration-200"
            >
              <img
                src={icon.image}
                alt={icon.alt}
                width="16px"
                height="16px"
              />
            </a>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl border border-gray-200 shadow-sm py-6 px-4"
            >
              <p className="text-2xl md:text-3xl font-bold text-lochmara-500">
                {stat.value}
              </p>
              <p className="mt-1 text-xs md:text-sm text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="about"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
            aria-label="Scroll to about"
            className="cursor-pointer w-9 h-9 inline-flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:border-lochmara-500 hover:text-lochmara-500 transition-colors"
          >
            <ArrowDownIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
