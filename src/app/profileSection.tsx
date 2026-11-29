import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { BookOpenText, type LucideIcon } from "lucide-react";
import oracle from "@iconify-icons/simple-icons/oracle";
import sap from "@iconify-icons/simple-icons/sap";
import postgresql from "@iconify-icons/simple-icons/postgresql";
import mysql from "@iconify-icons/simple-icons/mysql";
import apachekafka from "@iconify-icons/simple-icons/apachekafka";
import apachespark from "@iconify-icons/simple-icons/apachespark";
import apacheairflow from "@iconify-icons/simple-icons/apacheairflow";
import docker from "@iconify-icons/simple-icons/docker";
import grafana from "@iconify-icons/simple-icons/grafana";
import amazonaws from "@iconify-icons/simple-icons/amazonaws";
import googlecloud from "@iconify-icons/simple-icons/googlecloud";
import python from "@iconify-icons/simple-icons/python";
import react from "@iconify-icons/simple-icons/react";
import linux from "@iconify-icons/simple-icons/linux";
import microsoftexcel from "@iconify-icons/simple-icons/microsoftexcel";
import plsql from "@iconify-icons/devicon-plain/plsql";
import java from "@iconify-icons/devicon-plain/java";

type IconData = { body: string; width?: number; height?: number };

// Renders an Iconify icon as inline SVG. It uses currentColor, so the group tint applies.
function Logo({ data, className }: { data: IconData; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${data.width ?? 24} ${data.height ?? 24}`}
      fill="currentColor"
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: data.body }}
    />
  );
}

type Skill = {
  name: string;
  logo?: IconData; // brand logo
  icon?: LucideIcon; // generic icon, for skills with no logo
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
      { name: "Oracle EBS", logo: oracle },
      { name: "PL/SQL", logo: plsql },
      { name: "SAP", logo: sap },
      { name: "PostgreSQL", logo: postgresql },
      { name: "MySQL", logo: mysql },
    ],
  },
  {
    label: "Data engineering",
    color: "#7C81A6",
    items: [
      { name: "Kafka", logo: apachekafka },
      { name: "Spark", logo: apachespark },
      { name: "Airflow", logo: apacheairflow },
      { name: "Docker", logo: docker },
      { name: "Grafana", logo: grafana },
      { name: "AWS", logo: amazonaws },
      { name: "GCP", logo: googlecloud },
    ],
  },
  {
    label: "Programming",
    color: "#D9A66B",
    items: [
      { name: "Python", logo: python },
      { name: "Java", logo: java },
      { name: "React", logo: react },
    ],
  },
  {
    label: "Tools",
    color: "#7FA99B",
    items: [
      { name: "Linux", logo: linux },
      { name: "Excel", logo: microsoftexcel }
    ],
  },
];

export default function ProfileSection() {
  return (
    <section
      id="profile"
      className="grid grid-cols-1 bg-[#15111A] px-6 py-12 text-[#EDE6F0] sm:px-10 lg:grid-cols-2 lg:px-24"
    >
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
            {[0, 1, 2, 3].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy > 0 || undefined}
                className={copy > 0 ? "skill-clone flex shrink-0" : "flex shrink-0"}
              >
                {skillGroups.map((group) => (
                  <Fragment key={group.label}>
                    {group.items.map(({ name, logo, icon: Icon }) => (
                      <li
                        key={name}
                        title={name}
                        aria-label={name}
                        style={{ "--g": group.color } as CSSProperties}
                        className="skill-chip mr-3 inline-flex size-12 shrink-0 items-center justify-center rounded-full border-[0.5px] transition-colors"
                      >
                        {logo ? (
                          <Logo data={logo} className="size-6" />
                        ) : (
                          Icon && (
                            <Icon
                              aria-hidden="true"
                              className="size-6"
                              strokeWidth={1.75}
                            />
                          )
                        )}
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
        <div className="text-justify">
          <p className="mt-7 text-sm leading-8 text-[#8C8295]">
            Hi, I&apos;m Natasha Dian Mahardita, a 7th-semester Computer Science student at BINUS University, 
            currently interning as an ERP Specialist. My passion for data led me to specialize in databases.
          </p>
          <p className="mt-5 text-sm leading-8 text-[#8C8295]">
            I&apos;m building my career as a Data Engineer, ERP Specialist, and Backend Developer. I also enjoy building websites, 
            from the technical structure to the user experience, and I aim to create reliable, impactful solutions.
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