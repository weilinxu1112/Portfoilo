import { Link } from "react-scroll";
import {
  UserIcon,
  ExternalLinkIcon,
  DocumentDownloadIcon,
  AcademicCapIcon,
  BadgeCheckIcon,
  CodeIcon,
  DatabaseIcon,
  GlobeIcon,
  CloudIcon,
  ChipIcon,
} from "@heroicons/react/outline";
import SectionBadge from "../shared/SectionBadge";
import {
  aboutData,
  techStacks,
  education,
  achievements,
  heroData,
} from "data/data";

const ICON_MAP = {
  code: CodeIcon,
  database: DatabaseIcon,
  globe: GlobeIcon,
  cloud: CloudIcon,
  chip: ChipIcon,
};

function About() {
  return (
    <section
      className="py-16 md:py-20 px-6 sm:px-10 lg:px-20 xl:container mx-auto"
      id="about"
    >
      <div className="text-center max-w-3xl mx-auto">
        <SectionBadge icon={UserIcon}>{aboutData.badge}</SectionBadge>
        <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          {aboutData.heading}
        </h2>
        <p className="mt-3 text-base text-gray-600">{aboutData.subheading}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
        <div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            <span className="font-bold text-gray-900">
              {aboutData.intro.bold}
            </span>
            {aboutData.intro.rest}
          </p>
          {aboutData.paragraphs.map((p, i) => (
            <p
              key={i}
              className="mt-4 text-sm md:text-base text-gray-700 leading-relaxed"
            >
              {p}
            </p>
          ))}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="my-work"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
            >
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-lochmara-500 hover:bg-lochmara-700 text-white font-semibold text-sm px-5 py-2.5 shadow-sm transition-colors"
              >
                <ExternalLinkIcon className="w-4 h-4" />
                View My Projects
              </button>
            </Link>
            <a
              href={heroData.cvUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 hover:border-gray-300 text-gray-800 font-semibold text-sm px-5 py-2.5 shadow-sm transition-colors"
            >
              <DocumentDownloadIcon className="w-4 h-4" />
              Download CV
            </a>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 text-lochmara-500 font-semibold mb-3">
              <AcademicCapIcon className="w-5 h-5" />
              <span>Education</span>
            </div>
            <div className="space-y-3">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm p-5"
                >
                  <h4 className="font-bold text-gray-900">{edu.degree}</h4>
                  {edu.school && (
                    <p className="text-sm text-lochmara-500 font-semibold mt-1">
                      {edu.school}
                    </p>
                  )}
                  {edu.location && (
                    <p className="text-sm text-gray-600">{edu.location}</p>
                  )}
                  {edu.dates && (
                    <p className="text-sm text-gray-600">{edu.dates}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 text-lochmara-500 font-semibold mb-3">
              <BadgeCheckIcon className="w-5 h-5" />
              <span>{aboutData.achievementsHeading}</span>
            </div>
            <ul className="space-y-2">
              {achievements.map((a) => (
                <li
                  key={a.id}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center justify-between gap-3"
                >
                  <span className="inline-flex items-center gap-2 text-sm text-gray-800">
                    <BadgeCheckIcon className="w-4 h-4 text-lochmara-500 flex-shrink-0" />
                    <span className="font-medium">{a.title}</span>
                  </span>
                  <span className="text-xs font-semibold text-lochmara-500 bg-lochmara-100 rounded-full px-2.5 py-0.5 flex-shrink-0">
                    {a.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h3 className="text-lg md:text-xl font-bold text-gray-900">
            {aboutData.expertiseHeading}
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            {aboutData.expertiseSubheading}
          </p>

          <div className="mt-5 space-y-4">
            {techStacks.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || CodeIcon;
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm p-5"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-lochmara-100 text-lochmara-500">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h4 className="font-semibold text-gray-900">
                      {cat.category}
                    </h4>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className={`text-xs font-medium rounded-full px-3 py-1 inline-flex items-center gap-1.5 ${
                          skill.primary
                            ? "bg-lochmara-500 text-white"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        <span>{skill.name}</span>
                        <span className="opacity-75">{skill.years}y</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
