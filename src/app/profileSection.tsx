import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import { BookOpenText, Code2, DatabaseZap, type LucideIcon } from "lucide-react";
import { FaAws, FaFileExcel, FaJava } from "react-icons/fa";
import {
  SiApacheairflow,
  SiApachekafka,
  SiApachespark,
  SiDocker,
  SiGooglecloud,
  SiGrafana,
  SiLinux,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSap,
} from "react-icons/si";

type SkillIcon = IconType | LucideIcon;

type Skill = {
  name: string;
  icon: SkillIcon;
};

type SkillGroup = {
  label: string;
  color: string; // tints the chip, border and icon for this group
  items: Skill[];
};

// Strongest skills first inside each group.
const skillGroups: SkillGroup[] = [
  {
    label: "Database",
    color: "#C97B84",
    items: [
      { name: "Oracle EBS", icon: DatabaseZap },
      { name: "PL/SQL", icon: Code2 },
      { name: "SAP", icon: SiSap },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    label: "Data engineering",
    color: "#7C81A6",
    items: [
      { name: "Kafka", icon: SiApachekafka },
      { name: "Spark", icon: SiApachespark },
      { name: "Airflow", icon: SiApacheairflow },
      { name: "Docker", icon: SiDocker },
      { name: "Grafana", icon: SiGrafana },
      { name: "AWS", icon: FaAws },
      { name: "GCP", icon: SiGooglecloud },
    ],
  },
  {
    label: "Programming",
    color: "#D9A66B",
    items: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "React", icon: SiReact },
    ],
  },
  {
    label: "Tools",
    color: "#7FA99B",
    items: [
      { name: "Linux", icon: SiLinux },
      { name: "Excel", icon: FaFileExcel },
      { name: "Documentation", icon: BookOpenText },
    ],
  },
];

// Scoped to this section. Move into globals.css if you prefer.
const marqueeStyles = `
@keyframes skill-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.skill-marquee {
  overflow: hidden;
  scrollbar-width: thin;
  scrollbar-color: #2E2434 transparent;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}
.skill-track {
  display: flex;
  width: max-content;
  animation: skill-marquee 55s linear infinite;
}
.skill-marquee:hover .skill-track,
.skill-marquee:focus-within .skill-track {
  animation-play-state: paused;
}
.skill-chip {
  background: color-mix(in srgb, var(--g) 16%, transparent);
  border-color: color-mix(in srgb, var(--g) 55%, transparent);
}
.skill-chip svg { color: var(--g); }
.skill-chip:hover {
  background: color-mix(in srgb, var(--g) 28%, transparent);
  border-color: var(--g);
}
.skill-hint { display: none; }
@media (max-width: 639px), (prefers-reduced-motion: reduce) {
  .skill-track { animation: none; padding-inline: 2rem; }
  .skill-clone { display: none; }
  .skill-marquee { overflow-x: auto; }
}
@media (max-width: 639px) {
  .skill-hint { display: block; }
}
`;

export default function ProfileSection() {
  return (
    <section
      id="profile"
      className="grid grid-cols-1 bg-[#15111A] px-6 py-12 text-[#EDE6F0] sm:px-10 lg:grid-cols-2 lg:px-24"
    >
      <style>{marqueeStyles}</style>
      <div
        id="skill"
        className="min-w-0 pb-8 pt-4 lg:col-span-2 lg:pb-12 lg:pt-6"
      >
        <div className="p-8 lg:p-12">
          <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.36em] text-[#C97B84]">
            Skills
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-[#EDE6F0] sm:text-4xl">
            What I work with
            <br/>
          </h2>
        </div>

        <div className="skill-marquee -mx-6 sm:-mx-10 lg:-mx-24">
          <div className="skill-track">
            {[false, true].map((isClone) => (
              <ul
                key={isClone ? "clone" : "original"}
                aria-hidden={isClone || undefined}
                className={isClone ? "skill-clone flex shrink-0" : "flex shrink-0"}
              >
                {skillGroups.map((group) => (
                  <Fragment key={group.label}>
                    <li
                      aria-hidden="true"
                      className="ml-1 mr-3.5 inline-flex items-center whitespace-nowrap border-l border-[#2E2434] pl-4 text-[11px] uppercase tracking-[0.2em] text-[#8C8295]"
                    >
                      {group.label}
                    </li>
                    {group.items.map(({ name, icon: Icon }) => (
                      <li
                        key={name}
                        style={{ "--g": group.color } as CSSProperties}
                        className="skill-chip mr-3 inline-flex items-center gap-2 whitespace-nowrap rounded-full border-[0.5px] px-4 py-[9px] text-sm text-[#EDE6F0] transition-colors"
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-[18px]"
                          strokeWidth={1.75}
                        />
                        <span>{name}</span>
                      </li>
                    ))}
                  </Fragment>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <p className="skill-hint mt-3 px-8 text-[11px] text-[#8C8295]">
          Swipe to browse
        </p>
      </div>
      <div className="p-8 lg:p-12">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.36em] text-[#C97B84]">
          About Me
        </p>
        <h2 className="text-3xl font-semibold leading-tight text-[#EDE6F0] sm:text-4xl">
          Hello!
          <br />
        </h2>
        <div className="allign-justify">
          <p className="mt-7 text-sm leading-8 text-[#8C8295]">
            Hi, I&apos;m Natasha Dian Mahardita, a 6th-semester Computer Science undergraduate student at BINUS University, currently pursuing an internship as an ERP Specialist.
            I have a strong interest and passion for the data field, which led me to specialize in database-focused Computer Science studies.
          </p>
          <p className="mt-5 text-sm leading-8 text-[#8C8295]">
            Through this journey, I aim to build my career as a professional Data Engineer, ERP Specialist, and Backend Developer.
            Beyond data and backend development, I also enjoy building websites and understanding their workflows, from the technical structure to the overall user experience.
            With the skills and knowledge I continue to develop, I aspire to become a professional IT developer who creates impactful and reliable solutions.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center p-8 lg:p-12">
        <div className="relative h-64 w-56 overflow-hidden rounded-3xl border border-[#7C81A6]/20 bg-[#15111A] shadow-[0_0_24px_rgba(0,0,0,0.15)]">
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <rect x="0" y="0" width="100%" height="100%" fill="none" stroke="#7C81A6" strokeWidth="2" opacity="0.3" />
          </svg>
          <Image
            src="/images/dummy.svg"
            alt="Profile photo"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}