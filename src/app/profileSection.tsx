import Image from "next/image";
import {
  BookOpenText,
  Braces,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  DatabaseZap,
  FileSpreadsheet,
  Layers3,
  Network,
  Bot,
  ServerCog,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: {
    name: string;
    icon: LucideIcon;
  }[];
};

const skills: SkillGroup[] = [
  {
    title: "Database",
    icon: Database,
    items: [
      { name: "Oracle EBS", icon: DatabaseZap },
      { name: "PL/SQL", icon: Code2 },
      { name: "SAP", icon: ServerCog },
      { name: "PostgreSQL", icon: Database },
      { name: "MySQL", icon: Database },
    ],
  },
  {
    title: "Data Engineering",
    icon: Layers3,
    items: [
      { name: "Kafka", icon: Network },
      { name: "Spark", icon: Cpu },
      { name: "Docker", icon: Container },
      { name: "Airflow", icon: Workflow },
      { name: "Grafana", icon: ChartNoAxesCombined },
      { name: "AWS", icon: Cloud },
      { name: "GCP", icon: Cloud },
    ],
  },
  {
    title: "Programming",
    icon: Bot,
    items: [
      { name: "Java", icon: Code2 },
      { name: "Python", icon: Bot },
      { name: "React", icon: Braces },
    ],
  },
  {
    title: "Others",
    icon: Network,
    items: [
      { name: "Linux", icon: Terminal },
      { name: "Excel", icon: FileSpreadsheet },
      { name: "Documentation", icon: BookOpenText },
    ],
  },
];

export default function ProfileSection() {
  return (
    <section
      id="profile"
      className="bg-[#15111A] px-6 py-12 text-[#EDE6F0] sm:px-10 lg:px-24"
    >
      <div className="mx-auto grid max-w-6xl border border-[#1F1825] bg-[#1F1825] lg:grid-cols-2">
        <div className="border-b border-[#1F1825] p-8 lg:border-b-0 lg:border-r lg:p-12">
          <div className="mb-8 flex items-center gap-5">
            <p className="text-xs font-medium uppercase tracking-[0.36em] text-[#C97B84]">
              About Me
            </p>
            <span className="h-px w-16 bg-[#C97B84]" />
          </div>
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
        <div
          id="skill"
          className="border-t border-[#15111A] px-8 pb-8 pt-4 lg:col-span-2 lg:px-12 lg:pb-12 lg:pt-6"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mb-6 flex items-center justify-center gap-5">
              <span className="h-px w-16 bg-[#C97B84]" />
              <p className="text-xs font-medium uppercase tracking-[0.36em] text-[#C97B84]">
                Skill
              </p>
              <span className="h-px w-16 bg-[#C97B84]" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map(({ title, icon: Icon, items }) => (
                <div
                  key={title}
                  className="rounded-lg border border-[#15111A] bg-[#15111A]/70 p-5 text-center"
                >
                  <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full border border-[#C97B84]/30 bg-[#1F1825] text-[#C97B84]">
                    <Icon aria-hidden="true" className="size-7" strokeWidth={1.5} />
                  </div>
                  <div className="mb-5 text-center">
                    <h3 className="font-semibold text-[#EDE6F0]">{title}</h3>
                  </div>
                  <ul className="grid grid-cols-2 gap-3 text-xs text-[#8C8295]">
                    {items.map(({ name, icon: SkillIcon }) => (
                      <li
                        key={name}
                        className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border border-[#1F1825] bg-[#1F1825] px-2 py-3"
                      >
                        <SkillIcon
                          aria-hidden="true"
                          className="size-5 text-[#C97B84]"
                          strokeWidth={1.5}
                        />
                        <span className="leading-snug">{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
