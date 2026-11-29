"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  formatProjectDate,
  getSortedProjectsByType,
  projectTypes,
  type ProjectType,
} from "@/lib/projects";

// Display name and text color for each tag. The data keeps the original values.
const tagStyles: Record<string, { label: string; className: string }> = {
  Perusahaan: { label: "Company", className: "text-[#C97B84]" },
  Individu: { label: "Personal", className: "text-[#7C81A6]" },
  Lomba: { label: "Competition", className: "text-[#7FA99B]" },
};

function getTag(tag: string) {
  return tagStyles[tag] ?? { label: tag, className: "text-[#EDE6F0]" };
}

export default function ProjectsSection() {
  const [selectedType, setSelectedType] = useState<ProjectType>("Data");
  const filteredProjects = getSortedProjectsByType(selectedType);

  return (
    <section
      id="projects"
      className="border-b border-[#1F1825] bg-[#15111A] px-6 py-24 text-[#EDE6F0] sm:px-10 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.36em] text-[#C97B84]">
              Projects
            </p>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight text-[#EDE6F0] sm:text-4xl">
              Where business logic meets data-driven engineering
              <span className="sr-only">...</span>
              <span aria-hidden="true" className="inline-flex w-10 text-[#EDE6F0]">
                <span className="animate-project-dot">.</span>
                <span className="animate-project-dot">.</span>
                <span className="animate-project-dot">.</span>
              </span>
            </h2>
          </div>

          <div className="flex gap-8">
            {projectTypes.map((tab) => {
              const isActive = selectedType === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedType(tab)}
                  className={`border-b pb-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? "border-[#C97B84] text-[#C97B84]"
                      : "border-transparent text-[#8C8295] hover:text-[#EDE6F0]"
                  }`}
                >
                  {tab}
                  <span className="ml-2 text-[#8C8295]">
                    ({getSortedProjectsByType(tab).length})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <ul key={selectedType} className="animate-project-grid border-b border-[#1F1825]">
          {filteredProjects.map((project, index) => {
            const tag = getTag(project.tag);

            return (
              <li key={project.slug} className="border-t border-[#1F1825]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group grid grid-cols-1 gap-5 rounded-lg border border-transparent px-4 py-8 transition duration-300 hover:border-[#C97B84]/70 hover:bg-[#EDE6F0] sm:grid-cols-[2.5rem_10rem_1fr_auto] sm:items-center sm:gap-8"
                >
                  <span className="text-xs font-medium tracking-[0.18em] text-[#8C8295] group-hover:text-[#15111A]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative h-40 w-full overflow-hidden rounded-lg border border-[#7C81A6]/20 bg-[#1F1825] sm:h-[100px] sm:w-40">
                    <Image
                      src={project.photo}
                      alt=""
                      fill
                      unoptimized
                      sizes="(min-width: 640px) 160px, 100vw"
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold leading-tight text-[#EDE6F0] transition-colors duration-300 group-hover:text-[#15111A]">
                      {project.name}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-8 text-[#8C8295] group-hover:text-[#15111A]">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.18em]">
                      <span className={`${tag.className} group-hover:text-[#15111A]`}>{tag.label}</span>
                      <span aria-hidden="true" className="text-[#8C8295] group-hover:text-[#15111A]">·</span>
                      <span className="text-[#8C8295] group-hover:text-[#15111A]">
                        {formatProjectDate(project.startingAt)}
                      </span>
                      <span className="rounded-full bg-[#C97B84]/10 px-3 py-1 normal-case tracking-normal text-[#C97B84] group-hover:bg-[#C97B84]/20 group-hover:text-[#15111A]">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <ArrowRight
                    aria-hidden="true"
                    className="hidden size-5 text-[#8C8295] transition duration-300 group-hover:translate-x-1 group-hover:text-[#15111A] motion-reduce:transform-none sm:block"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
