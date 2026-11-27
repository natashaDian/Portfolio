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

function getTagClasses(tag: string) {
  switch (tag) {
    case "Perusahaan":
      return "border-[#C97B84]/35 bg-[#C97B84]/12 text-[#C97B84]";
    case "Individu":
      return "border-[#7C81A6]/35 bg-[#7C81A6]/12 text-[#7C81A6]";
    case "Lomba":
      return "border-[#7FAE84]/35 bg-[#7FAE84]/12 text-[#7FAE84]";
    default:
      return "border-[#1F1825] bg-[#15111A]/90 text-[#EDE6F0]";
  }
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
            <h2 className="mt-5 max-w-2xl text-2xl font-semibold leading-tight text-[#EDE6F0] sm:text-5xl">
              Where business logic meets data-driven engineering
              <span className="sr-only">...</span>
              <span aria-hidden="true" className="inline-flex w-10 text-[#EDE6F0]">
                <span className="animate-project-dot">.</span>
                <span className="animate-project-dot">.</span>
                <span className="animate-project-dot">.</span>
              </span>
            </h2>
          </div>

          <div className="flex gap-3">
            {projectTypes.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedType(tab)}
                className={`h-11 rounded-full border px-5 text-xs font-medium uppercase tracking-[0.18em] transition duration-300 ${
                  selectedType === tab
                    ? "border-[#C97B84] bg-[#1F1825] text-[#C97B84]"
                    : "border-[#1F1825] bg-[#1F1825] text-[#8C8295] hover:border-[#7C81A6] hover:text-[#EDE6F0]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="animate-project-grid mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-2">
          {filteredProjects.map((project) => (
              <article
                key={project.slug}
                className="group overflow-hidden rounded-lg border border-[#1F1825] bg-[#1F1825]/80 transition duration-300 hover:border-[#C97B84]/70 hover:bg-[#EDE6F0]"
              >
                <div className="relative h-52 overflow-hidden bg-white">
                  <Image
                    src={project.photo}
                    alt={project.name}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain object-center p-5 transition duration-500 group-hover:scale-105 sm:p-7"
                  />
                </div>

                <div className="flex min-h-[310px] flex-col p-8">
                  <span
                    className={`inline-flex w-fit rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] backdrop-blur-sm ${getTagClasses(project.tag)}`}
                  >
                    {project.tag}
                  </span>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span className="text-xs text-[#8C8295] group-hover:text-[#15111A]/70">
                      {formatProjectDate(project.startingAt)}
                    </span>
                    <span className="rounded-full bg-[#C97B84]/10 px-3 py-1 text-xs text-[#C97B84] group-hover:text-[#15111A]">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-tight text-[#EDE6F0] group-hover:text-[#15111A]">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#8C8295] group-hover:text-[#15111A]/75">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-8">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-[#C97B84] px-5 text-xs font-medium uppercase tracking-[0.18em] text-[#C97B84] transition duration-300 hover:bg-[#C97B84] hover:text-[#15111A] group-hover:border-[#15111A] group-hover:text-[#15111A] group-hover:hover:border-[#C97B84]"
                    >
                      View detail
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
