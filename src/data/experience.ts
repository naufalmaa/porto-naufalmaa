// Work history, education and credentials shown in the profile column of the home page.
// Source: the LinkedIn profile export of 2026-12-01. Months are 1-based; an open role has no `end`.

export interface YearMonth {
  year: number;
  month: number;
}

export interface HighlightGroup {
  /** what the bullets are about, e.g. a product; links to its case study when there is one */
  title: string;
  href?: string;
  bullets: string[];
}

export interface Role {
  title: string;
  company: string;
  location: string;
  start: YearMonth;
  end?: YearMonth;
  summary: string;
  groups: HighlightGroup[];
  stack?: string[];
}

export const experience: Role[] = [
  {
    title: "Data Scientist & Analyst",
    company: "Waviv Technologies",
    location: "Jakarta, Indonesia",
    start: { year: 2023, month: 2 },
    summary:
      "Person in charge of three AI and data products for upstream oil and gas clients. I lead product, data, and engineering, and work directly with the client's engineers and regulators.",
    groups: [
      {
        title: "Proview: early warning for production wells (PHE OSES, pilot)",
        href: "/projects/proview",
        bullets: [
          "LightGBM models score each well's risk of failing in 7, 14 and 30 days, trained on 23 features from 11.4M daily well records (1970 to 2025). Flagged wells fail about 5x more often than the base rate.",
          "A visit planner turns the scores into which vessel goes to which platform; a one-year replay bounds the upside at about 85% less oil lost to failures.",
          "The Python pipeline that moved decades of Excel reports into a production datamart.",
        ],
      },
      {
        title: "SafeView AI CSMS: AI review of contractor safety documents (PHE OSES, in production)",
        href: "/projects/safeview",
        bullets: [
          "Pre-scores 29 HSE elements with three LLM jurors and a consensus, reading scanned PDFs through OCR and quoting the evidence behind every score.",
          "A checklist rubric replaced silent fallback scores: 27 of 29 elements within one level of the human evaluator on a real contract, and zero invented scores when the model is down.",
        ],
      },
      {
        title: "Geosurvai: exploration oversight platform (SKK Migas)",
        href: "/projects/geosurvai",
        bullets: [
          "The platform the Exploration Division uses to track seismic surveys, studies, permits, and costs across Indonesia: 12 modules on 100+ tables aligned to PPDM 3.9.",
          "Zara, a text-to-SQL assistant on a self-hosted LLM that answers 43 of 45 evaluation questions correctly, read-only by design.",
        ],
      },
      {
        title: "Earlier at Waviv (2023 to 2024)",
        bullets: [
          "Evaluated three LLMs (OpenAI, Llama, LLaVA) for AI products in the banking and refinery sectors.",
          "Coordinated a team of 6 in sprints; built dashboards for SKK Migas and Bumi Siak Pusako.",
        ],
      },
    ],
    stack: ["Python", "LightGBM", "SQL", "PostgreSQL / PostGIS / pgvector", "Open-weight LLMs", "OCR", "MCP", "FastAPI", "Fastify", "React"],
  },
  {
    title: "Geologist, Research Analyst & Site Manager",
    company: "PT LAPI ITB",
    location: "Bandung, West Java, Indonesia",
    start: { year: 2021, month: 5 },
    end: { year: 2023, month: 1 },
    summary: "Field geology and spatial data for energy and government clients, the base of my data work today.",
    groups: [
      {
        title: "Field investigations",
        bullets: [
          "Led field investigations for 3 client projects: Pertamina Hulu Rokan (bioremediation investigation), the Geospatial Information Agency (field data analysis), and Bandung Regency spatial planning (hazard and resource estimation).",
          "Designed survey programs (drilling, geoelectrical, sampling) and managed field teams of up to 10.",
          "Built the project geological and spatial databases with QA/QC rules; analyzed 100+ datasets in Petrel, ArcGIS, QGIS, and RockWorks for technical reports.",
        ],
      },
    ],
    stack: ["Petrel", "ArcGIS", "QGIS", "RockWorks", "QA/QC"],
  },
];

export const education = [{ period: "2016 to 2021", degree: "B.Sc. Geological Engineering", school: "Institut Teknologi Bandung (ITB)" }];

export const certifications = [
  { name: "AWS Certified AI Practitioner", issuer: "Amazon Web Services" },
  { name: "Google Cybersecurity Certificate", issuer: "Google" },
  { name: "Transform Geoscience Data with Deep Learning: Learn, Implement, Optimize", issuer: "GeoSoftware" },
  { name: "Analytics and Data Science", issuer: "Pacmann" },
];

export const languages = ["Indonesian (native)", "English (professional working)"];

export const publications = [{ title: "Digital Transformation in Seismic Acquisition: Building the Foundation for a National Knowledge System with Geosurvai", href: "/projects/geosurvai" }];

export const awards = [
  "1st place, Geological Mining Day paper competition",
  "2nd place, Quake It Off competition, Geoscience Industrial Week 2019",
  "2nd place, Re-Orienteering competition, HMTG \"GEOI\" Pakuan, Bogor",
];

/** "2 yr 10 mo" between two months, counting both ends like LinkedIn does. */
export function duration(start: YearMonth, end: YearMonth): string {
  const months = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years ? `${years} yr` : "", rest ? `${rest} mo` : ""].filter(Boolean).join(" ") || "1 mo";
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth({ year, month }: YearMonth): string {
  return `${MONTHS[month - 1]} ${year}`;
}
