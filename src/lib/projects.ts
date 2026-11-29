export type ProjectType = "Data" | "Software";

export type Project = {
  slug: string;
  name: string;
  tag: string;
  description: string;
  type: ProjectType;
  status: string;
  link: string;
  startingAt: string;
  photo: string;
};

export const projects: Project[] = [
  {
    slug: "automated-email-retur-notification",
    name: "Automated Email Retur Notification",
    tag: "Perusahaan",
    description:
      "Automated scheduled supplier invoice processing with PL/SQL procedures, form, validation logic, and workflow routing.",
    type: "Data",
    status: "Complete",
    link: "confidential",
    startingAt: "2026-04-01",
    photo: "/images/NotifikasiEnseval.png",
  },
  {
    slug: "airbnb-profit-at-a-glance",
    name: "AirBnB Profit at a Glance",
    tag: "Individu",
    description:
      "A Tableau overview for U.S. hosts, explaining price distribution and property type performance across bookings.",
    type: "Data",
    status: "Complete",
    link: "https://public.tableau.com/views/AirBnBMarketTrend/Dashboard2?:language=en-GB&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    startingAt: "2025-09-04",
    photo: "/images/AirBnb.png",
  },
  {
    slug: "itfest-ipb-plant-detection",
    name: "ITFest IPB: Plant Detection",
    tag: "Lomba",
    description:
      "A machine learning web app for plant disease detection, built with Python and deployed for a national AI competition.",
    type: "Software",
    status: "Complete",
    link: "https://plant-disease2.vercel.app",
    startingAt: "2025-07-05",
    photo: "/images/ITFest.png",
  },
  {
    slug: "buybuddy",
    name: "BuyBuddy",
    tag: "Individu",
    description:
      "A UI/UX grocery comparison app concept designed to help students compare prices across stores efficiently.",
    type: "Software",
    status: "Complete",
    link: "",
    startingAt: "2024-10-27",
    photo: "/images/buybuddy.png",
  },
  {
    slug: "satria-data-deforestasi-indonesia",
    name: "Satria Data: Deforestasi Indonesia",
    tag: "Lomba",
    description:
      "An infographic poster analyzing forest problems in Indonesia through a climate action and data analytics lens.",
    type: "Data",
    status: "Complete",
    link: "https://www.canva.com/design/DAGHcEvnD5c/VaGzB1aBYvQ4Brc0UhVKqw/edit?utm_content=DAGHcEvnD5c&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    startingAt: "2024-06-20",
    photo: "/images/SatriaData.png",
  },
  {
    slug: "asean-dse-overcoming-malnutrition",
    name: "ASEAN DSE: Overcoming Malnutrition",
    tag: "Lomba",
    description:
      "An international data analytics project discussing malnutrition in Indonesia and food distribution challenges.",
    type: "Data",
    status: "Complete",
    link: "https://drive.google.com/file/d/1S0CjOChLQVjFwaxdEPYr8KhkMvElJq1y/view?usp=sharing",
    startingAt: "2024-06-14",
    photo: "/images/ASEANDSE.png",
  },
  {
    slug: "hacknation-bazzup-website",
    name: "Hackathon by UNISKA: Bazzup Website",
    tag: "Lomba",
    description:
      "A web application for a hackathon competition, focusing on solving market problem challenges with a user-friendly interface and efficient functionality.",
    type: "Software",
    status: "Complete",
    link: "https://bazzup.vercel.app",
    startingAt: "2026-09-19",
    photo: "/images/bazzupWebsite.png",
  },
];

export const projectTypes: ProjectType[] = ["Data", "Software"];

export function formatProjectDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getSortedProjectsByType(type: ProjectType) {
  return projects
    .filter((project) => project.type === type)
    .sort(
      (a, b) =>
        new Date(b.startingAt).getTime() - new Date(a.startingAt).getTime(),
    );
}
