import { useMemo, useState } from "react";
import {
  CodeIcon,
  CalendarIcon,
  ExternalLinkIcon,
  CollectionIcon,
} from "@heroicons/react/outline";
import SectionBadge from "../shared/SectionBadge";
import { showCases, projectCategories, socialIcons } from "data/data";

const GITHUB_URL =
  socialIcons.find((s) => s.text === "GitHub")?.url || "https://github.com/";

const MAX_VISIBLE_TECH = 4;

function ProjectCard({ project }) {
  const visibleTech = project.tech.slice(0, MAX_VISIBLE_TECH);
  const overflow = project.tech.length - MAX_VISIBLE_TECH;
  return (
    <article className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col h-full hover:shadow-md hover:-translate-y-1 transition transform duration-200">
      <div className="flex items-start justify-between gap-3 mb-4">
        <span className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-lochmara-100 text-lochmara-500">
          <CodeIcon className="w-5 h-5" />
        </span>
        <span className="text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-full px-3 py-1">
          {project.category}
        </span>
      </div>

      <h3 className="text-base md:text-lg font-bold text-gray-900 leading-snug">
        {project.title}
      </h3>

      <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
        {project.desc}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {visibleTech.map((t) => (
          <li
            key={t}
            className="text-xs font-medium text-orange-800 bg-orange-100 rounded-full px-2.5 py-1"
          >
            {t}
          </li>
        ))}
        {overflow > 0 && (
          <li className="text-xs font-medium text-gray-700 bg-gray-100 rounded-full px-2.5 py-1">
            +{overflow}
          </li>
        )}
      </ul>

      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-600">
          <CalendarIcon className="w-3.5 h-3.5" />
          {project.date}
        </span>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1 text-sm font-semibold text-lochmara-500 hover:underline"
          >
            Details
            <ExternalLinkIcon className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

function Works() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? showCases
        : showCases.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      className="py-16 md:py-20 px-6 sm:px-10 lg:px-20 xl:container mx-auto"
      id="my-work"
    >
      <div className="text-center max-w-3xl mx-auto">
        <SectionBadge icon={CollectionIcon}>Selected Work</SectionBadge>
        <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Featured Projects
        </h2>
        <p className="mt-3 text-base text-gray-600">
          A curated selection of projects showcasing technical excellence and
          innovation
        </p>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="inline-flex items-center gap-1 bg-white border border-gray-200 rounded-full p-1 shadow-sm flex-wrap justify-center max-w-full">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-colors ${
                activeCategory === cat
                  ? "bg-lochmara-500 text-white"
                  : "text-gray-700 hover:text-lochmara-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-gray-600">
          No projects in this category yet.
        </p>
      )}

      <div className="mt-10 text-center">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 text-sm font-semibold text-lochmara-500 hover:underline"
        >
          More on GitHub →
        </a>
      </div>
    </section>
  );
}

export default Works;
