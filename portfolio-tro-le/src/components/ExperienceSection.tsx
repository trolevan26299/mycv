"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";

interface Project {
  name: string;
  description: string;
  techStack: string[];
}

interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: "fulltime" | "freelance" | "intern";
  summary: string;
  projects: Project[];
  accentColor: string;
}

const experiences: Experience[] = [
  {
    id: "v3",
    role: "DevOps Engineer & Fullstack Developer",
    company: "V3",
    companyUrl: "https://azplays.com",
    location: "Sihanouk Ville, Cambodia",
    period: "09/2023 - Present",
    type: "fulltime",
    summary: "Leading development of 7 major products in a Telegram-based betting ecosystem",
    projects: [
      {
        name: "SP247 - Automated Customer Service Platform",
        description: "Routes Telegram messages to employees, calculates real-time KPIs, manages customer groups",
        techStack: ["NestJS", "Next.js", "MongoDB", "Redis", "Jenkins", "GCP"],
      },
      {
        name: "BET99.AI - Telegram Betting Ecosystem",
        description: "Comprehensive betting platform with Mini App & Bot, centralized admin dashboard",
        techStack: ["Next.js", "Redux Toolkit", "Shadcn", "Telegram SDK", "Jenkins"],
      },
      {
        name: "AI-Winlose - Automated Ticket Verification",
        description: "Self-check betting tickets via Telegram Chatbot with CS Dashboard for analytics",
        techStack: ["Next.js", "TanStack Table", "Prometheus", "Grafana", "Jenkins"],
      },
      {
        name: "Data Scan Source - Centralized Data Crawling",
        description: "High-throughput crawling middleware for Win/Loss, Bet Lists across ecosystem",
        techStack: ["Kubernetes", "Terraform", "Rancher", "GitLab Runner", "GCP"],
      },
      {
        name: "SSO Gateway - Centralized Security & Identity",
        description: "Central API gateway with Kong for JWT Auth, Rate Limiting, IP Whitelisting",
        techStack: ["Kong Gateway", "JWT", "GitLab Runner", "GCP", "Cloud Functions"],
      },
      {
        name: "ASM - Agent & Customer Management",
        description: "Core platform for multi-tier agent hierarchies and customer profiles",
        techStack: ["NestJS", "MongoDB", "Elasticsearch", "Next.js", "Shadcn UI"],
      },
      {
        name: "Monitor System - Infrastructure Observability",
        description: "Comprehensive monitoring for OS and Databases with real-time Telegram alerts",
        techStack: ["Prometheus", "Grafana", "Node Exporter", "Alertmanager"],
      },
    ],
    accentColor: "emerald",
  },
  {
    id: "libsoft",
    role: "Fullstack Developer",
    company: "LibSoft",
    companyUrl: "https://www.evotech.vn",
    location: "Remote (Freelance)",
    period: "03/2024 - 08/2024",
    type: "freelance",
    summary: "Solo freelancer delivering full e-commerce solution on Zalo Mini App platform",
    projects: [
      {
        name: "Zalo Mini App E-commerce",
        description: "User-facing app with native-like UX and Admin Dashboard for product/sales management",
        techStack: ["Next.js", "Redux Toolkit", "Strapi CMS", "MongoDB", "Redis"],
      },
    ],
    accentColor: "blue",
  },
  {
    id: "seoul",
    role: "Fullstack Developer",
    company: "Seoul System Vina Co",
    location: "Da Nang, Vietnam",
    period: "08/2022 - 09/2023",
    type: "fulltime",
    summary: "Built enterprise-grade ecosystem for media industry operations",
    projects: [
      {
        name: "Asset Management System (AMS)",
        description: "Multimedia content management with Workflow Management System for journalists",
        techStack: ["NestJS", "MySQL", "ReactJS", "Redux Saga", "MobX", "Redis"],
      },
    ],
    accentColor: "cyan",
  },
  {
    id: "glory",
    role: "Frontend Web3 Developer",
    company: "Glory Finance",
    companyUrl: "https://app.gloryfinance.io",
    location: "Remote (Freelance)",
    period: "02/2023 - 07/2023",
    type: "freelance",
    summary: "Developed comprehensive DeFi platform for crypto asset management",
    projects: [
      {
        name: "DeFi Ecosystem Platform",
        description: "Staking, Swapping, Yield Farming with MetaMask/WalletConnect integration",
        techStack: ["Next.js", "Web3.js", "TypeScript", "Chakra UI", "TailwindCSS"],
      },
    ],
    accentColor: "purple",
  },
  {
    id: "archisketch",
    role: "Fullstack Developer",
    company: "Archisketch VN Co",
    companyUrl: "https://www.archisketch.com",
    location: "Da Nang, Vietnam",
    period: "06/2020 - 08/2021",
    type: "fulltime",
    summary: "Built specialized e-commerce for high-value digital assets",
    projects: [
      {
        name: "3D E-commerce Platform",
        description: "Selling 3D models for furniture, game items, and Metaverse environments",
        techStack: ["ReactJS", "Express.js", "MongoDB", "Redis", "Ant Design"],
      },
    ],
    accentColor: "orange",
  },
  {
    id: "fpt",
    role: "Intern Frontend Developer",
    company: "FPT Software",
    location: "Da Nang, Vietnam",
    period: "08/2019 - 05/2020",
    type: "intern",
    summary: "First professional experience in enterprise software development",
    projects: [
      {
        name: "Danang City Population Management",
        description: "Government website for population data management and reporting",
        techStack: ["ReactJS", "Redux", "HTML5", "TailwindCSS", "Material UI"],
      },
    ],
    accentColor: "rose",
  },
];

const accentColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    dot: "bg-emerald-500",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-400",
    dot: "bg-blue-500",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    text: "text-cyan-400",
    dot: "bg-cyan-500",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    text: "text-purple-400",
    dot: "bg-purple-500",
  },
  orange: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    text: "text-orange-400",
    dot: "bg-orange-500",
  },
  rose: {
    bg: "bg-rose-500/10",
    border: "border-rose-500/30",
    text: "text-rose-400",
    dot: "bg-rose-500",
  },
};

const typeLabels: Record<string, { label: string; class: string }> = {
  fulltime: { label: "Full-time", class: "bg-emerald-500/20 text-emerald-400" },
  freelance: { label: "Freelance", class: "bg-blue-500/20 text-blue-400" },
  intern: { label: "Internship", class: "bg-amber-500/20 text-amber-400" },
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-sm font-medium text-purple-400">
            Career Journey
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Work{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            5+ years building scalable products across startups and enterprises
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent md:left-1/2 md:-translate-x-1/2" />

          {/* Experience Cards */}
          {experiences.map((exp, index) => {
            const colors = accentColors[exp.accentColor];
            const typeInfo = typeLabels[exp.type];
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "relative mb-12 pl-8 md:w-1/2 md:pl-0",
                  isEven ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12 md:text-left"
                )}
              >
                {/* Timeline Dot */}
                <div
                  className={cn(
                    "absolute left-0 top-6 h-4 w-4 rounded-full border-4 border-background",
                    colors.dot,
                    "md:left-auto",
                    isEven ? "md:right-0 md:translate-x-[calc(50%+2px)]" : "md:left-0 md:-translate-x-[calc(50%+2px)]"
                  )}
                >
                  {/* Pulse Effect */}
                  <span
                    className={cn(
                      "absolute inset-0 animate-ping rounded-full opacity-75",
                      colors.dot
                    )}
                    style={{ animationDuration: "2s" }}
                  />
                </div>

                {/* Card */}
                <div
                  className={cn(
                    "group relative rounded-2xl p-6",
                    "border border-white/10 bg-white/5",
                    "transition-all duration-300",
                    "hover:bg-white/10 hover:border-white/20",
                    "hover:shadow-xl hover:shadow-black/20"
                  )}
                >
                  {/* Header */}
                  <div className={cn("mb-4", isEven ? "md:text-right" : "md:text-left")}>
                    {/* Type Badge */}
                    <span
                      className={cn(
                        "mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium",
                        typeInfo.class
                      )}
                    >
                      {typeInfo.label}
                    </span>

                    {/* Role */}
                    <h3 className="mb-1 text-xl font-bold text-foreground">
                      {exp.role}
                    </h3>

                    {/* Company */}
                    <div
                      className={cn(
                        "mb-2 flex items-center gap-2",
                        isEven ? "md:justify-end" : "md:justify-start"
                      )}
                    >
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "flex items-center gap-1 font-semibold transition-colors",
                            colors.text,
                            "hover:underline cursor-pointer"
                          )}
                        >
                          {exp.company}
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className={cn("font-semibold", colors.text)}>
                          {exp.company}
                        </span>
                      )}
                    </div>

                    {/* Meta Info */}
                    <div
                      className={cn(
                        "flex flex-wrap items-center gap-4 text-sm text-muted-foreground",
                        isEven ? "md:justify-end" : "md:justify-start"
                      )}
                    >
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p
                    className={cn(
                      "mb-4 text-sm text-muted-foreground",
                      isEven ? "md:text-right" : "md:text-left"
                    )}
                  >
                    {exp.summary}
                  </p>

                  {/* Projects */}
                  <div className="space-y-3">
                    {exp.projects.map((project, pIndex) => (
                      <div
                        key={project.name}
                        className={cn(
                          "rounded-xl border border-white/5 bg-white/5 p-3",
                          "transition-colors duration-200 hover:bg-white/10"
                        )}
                      >
                        <h4
                          className={cn(
                            "mb-1 text-sm font-semibold text-foreground",
                            isEven ? "md:text-right" : "md:text-left"
                          )}
                        >
                          {project.name}
                        </h4>
                        <p
                          className={cn(
                            "mb-2 text-xs text-muted-foreground",
                            isEven ? "md:text-right" : "md:text-left"
                          )}
                        >
                          {project.description}
                        </p>
                        <div
                          className={cn(
                            "flex flex-wrap gap-1.5",
                            isEven ? "md:justify-end" : "md:justify-start"
                          )}
                        >
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className={cn(
                                "rounded-md px-2 py-0.5 text-[10px] font-medium",
                                colors.bg,
                                colors.text
                              )}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Hover Glow */}
                  <div
                    className={cn(
                      "absolute inset-0 -z-10 rounded-2xl opacity-0 blur-2xl transition-opacity duration-300",
                      colors.bg,
                      "group-hover:opacity-50"
                    )}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Education Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4">
            <Briefcase size={20} className="text-emerald-400" />
            <div className="text-left">
              <p className="text-sm font-medium text-foreground">
                FPT University - Software Engineer
              </p>
              <p className="text-xs text-muted-foreground">
                2017 - 2021 • Da Nang, Vietnam
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
