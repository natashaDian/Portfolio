import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  formatProjectDate,
  getProjectBySlug,
  projects,
} from "@/lib/projects";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} | Natasha Dian Mahardita`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasPublicLink = project.link && project.link !== "confidential";

  return (
    <main className="min-h-screen bg-[#15111A] px-6 py-10 text-[#EDE6F0] sm:px-10 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/#projects"
          scroll={false}
          className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#C97B84] transition-colors duration-300 hover:text-[#EDE6F0]"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transform-none"
          />
          Back to projects
        </Link>

        <section className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="relative min-h-[320px] overflow-hidden rounded-lg border border-[#1F1825] bg-white lg:min-h-[520px]">
            <Image
              src={project.photo}
              alt={project.name}
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-contain object-center p-5 sm:p-8 lg:p-10"
            />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.36em] text-[#C97B84]">
              {project.type} Project
            </p>
            <h1 className="mt-5 text-3xl font-semibold leading-tight text-[#EDE6F0] sm:text-4xl">
              {project.name}
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-[#8C8295]">
              {project.description}
            </p>

            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#1F1825] bg-[#1F1825]/80 p-5">
                <dt className="text-xs uppercase tracking-[0.18em] text-[#8C8295]">
                  Category
                </dt>
                <dd className="mt-2 text-lg font-semibold text-[#EDE6F0]">
                  {project.tag}
                </dd>
              </div>
              <div className="rounded-lg border border-[#1F1825] bg-[#1F1825]/80 p-5">
                <dt className="text-xs uppercase tracking-[0.18em] text-[#8C8295]">
                  Status
                </dt>
                <dd className="mt-2 text-lg font-semibold text-[#EDE6F0]">
                  {project.status}
                </dd>
              </div>
              <div className="rounded-lg border border-[#1F1825] bg-[#1F1825]/80 p-5">
                <dt className="text-xs uppercase tracking-[0.18em] text-[#8C8295]">
                  Started
                </dt>
                <dd className="mt-2 text-lg font-semibold text-[#EDE6F0]">
                  {formatProjectDate(project.startingAt)}
                </dd>
              </div>
              <div className="rounded-lg border border-[#1F1825] bg-[#1F1825]/80 p-5">
                <dt className="text-xs uppercase tracking-[0.18em] text-[#8C8295]">
                  Type
                </dt>
                <dd className="mt-2 text-lg font-semibold text-[#EDE6F0]">
                  {project.type}
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              {hasPublicLink ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#C97B84] px-5 text-xs font-medium uppercase tracking-[0.18em] text-[#C97B84] transition duration-300 hover:bg-[#C97B84] hover:text-[#15111A]"
                >
                  Open project
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              ) : (
                <span className="inline-flex h-11 items-center rounded-full border border-[#1F1825] bg-[#1F1825] px-5 text-xs font-medium uppercase tracking-[0.18em] text-[#C97B84]">
                  {project.link === "confidential"
                    ? "Confidential project"
                    : "Project link unavailable"}
                </span>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
