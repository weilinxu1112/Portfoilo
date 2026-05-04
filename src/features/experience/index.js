import {
  BriefcaseIcon,
  CalendarIcon,
  OfficeBuildingIcon,
  LocationMarkerIcon,
  CheckCircleIcon,
} from "@heroicons/react/outline";
import SectionBadge from "../shared/SectionBadge";
import { experiences, heroData } from "data/data";

function Experience() {
  return (
    <section
      className="py-16 md:py-20 px-6 sm:px-10 lg:px-20 xl:container mx-auto"
      id="experience"
    >
      <div className="text-center max-w-3xl mx-auto">
        <SectionBadge icon={BriefcaseIcon}>Experience</SectionBadge>
        <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Professional Journey
        </h2>
        <p className="mt-3 text-base text-gray-600">
          Staff-level engineering experience leading teams and architecting
          scalable systems
        </p>
      </div>

      <div className="mt-12 max-w-5xl mx-auto space-y-6">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                {exp.status === "Current" && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-2.5 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Current
                  </span>
                )}
                {exp.tag && (
                  <span className="inline-flex items-center text-xs font-medium text-orange-800 bg-orange-100 rounded-full px-2.5 py-1">
                    {exp.tag}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-full px-3 py-1">
                <CalendarIcon className="w-3.5 h-3.5" />
                {exp.dates}
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-gray-900">
              {exp.title}
            </h3>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="inline-flex items-center gap-1.5 text-lochmara-500 font-semibold">
                <OfficeBuildingIcon className="w-4 h-4" />
                {exp.company}
              </span>
              <span className="inline-flex items-center gap-1.5 text-gray-600">
                <LocationMarkerIcon className="w-4 h-4" />
                {exp.location}
              </span>
            </div>

            <p className="mt-4 text-sm md:text-base text-gray-700 leading-relaxed">
              {exp.description}
            </p>

            <div className="mt-5">
              <h4 className="font-semibold text-gray-900 text-sm mb-2">
                Technologies
              </h4>
              <ul className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="text-xs font-medium text-orange-800 bg-orange-100 rounded-full px-2.5 py-1"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h4 className="font-semibold text-gray-900 text-sm mb-2">
                Key Achievements
              </h4>
              <ul className="space-y-2">
                {exp.achievements.map((a, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <CheckCircleIcon className="w-4 h-4 text-lochmara-500 flex-shrink-0 mt-0.5" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href={heroData.cvUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 hover:border-gray-300 text-gray-800 font-semibold text-sm px-5 py-2.5 shadow-sm"
        >
          View Full Resume
        </a>
      </div>
    </section>
  );
}

export default Experience;
