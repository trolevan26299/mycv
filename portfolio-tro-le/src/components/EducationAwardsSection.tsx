"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  GraduationCap,
  Award,
  Trophy,
  Medal,
  Calendar,
  MapPin,
  BookOpen,
  Shield,
} from "lucide-react";

interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
  icon: React.ReactNode;
  accentColor: string;
}

interface AwardItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  type: "gold" | "silver" | "bronze";
  icon: React.ReactNode;
}

const educations: Education[] = [
  {
    id: "fpt",
    institution: "FPT University",
    degree: "Software Engineer",
    period: "2017 - 2021",
    location: "Da Nang, Vietnam",
    icon: <GraduationCap size={20} />,
    accentColor: "orange",
  },
  {
    id: "vti",
    institution: "VTI Academy",
    degree: "System Admin Pro",
    period: "09/2025 - Present",
    icon: <Shield size={20} />,
    accentColor: "blue",
  },
  {
    id: "200lab-micro",
    institution: "200Lab",
    degree: "DevOps Microservice on AWS",
    period: "08/2022 - 01/2023",
    icon: <BookOpen size={20} />,
    accentColor: "purple",
  },
  {
    id: "200lab-backend",
    institution: "200Lab",
    degree: "DevOps For Backend",
    period: "01/2022 - 06/2022",
    icon: <BookOpen size={20} />,
    accentColor: "cyan",
  },
];

const awards: AwardItem[] = [
  {
    id: "eoq-q1",
    title: "Employee of the Quarter Q1",
    organization: "V3 Company",
    year: "2025",
    type: "gold",
    icon: <Trophy size={24} />,
  },
  {
    id: "eoq-q3",
    title: "Employee of the Quarter Q3",
    organization: "V3 Company",
    year: "2025",
    type: "gold",
    icon: <Trophy size={24} />,
  },
  {
    id: "soty",
    title: "Student of the Year Award",
    organization: "FPT University",
    year: "2020",
    type: "gold",
    icon: <Medal size={24} />,
  },
];

const accentColors: Record<string, { bg: string; border: string; text: string }> = {
  orange: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    text: "text-orange-400",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-400",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    text: "text-purple-400",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    text: "text-cyan-400",
  },
};

const awardColors: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  gold: {
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    text: "text-amber-400",
    glow: "shadow-amber-500/20",
  },
  silver: {
    bg: "bg-slate-400/10",
    border: "border-slate-400/30",
    text: "text-slate-300",
    glow: "shadow-slate-400/20",
  },
  bronze: {
    bg: "bg-orange-600/10",
    border: "border-orange-600/30",
    text: "text-orange-500",
    glow: "shadow-orange-600/20",
  },
};

export default function EducationAwardsSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 h-80 w-80 rounded-full bg-amber-500/5 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 h-80 w-80 rounded-full bg-blue-500/5 blur-3xl" />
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
          <span className="mb-4 inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
            Background
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Education &{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Continuous learning and recognized excellence
          </p>
        </motion.div>

        {/* Two Column Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <GraduationCap size={20} />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Education & Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {educations.map((edu, index) => {
                const colors = accentColors[edu.accentColor];
                return (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className={cn(
                      "group relative rounded-2xl p-5",
                      "border border-white/10 bg-white/5",
                      "backdrop-blur-sm",
                      "transition-all duration-300",
                      "hover:bg-white/10 hover:border-white/20"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                          colors.bg,
                          colors.text
                        )}
                      >
                        {edu.icon}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h4 className="mb-1 font-semibold text-foreground">
                          {edu.institution}
                        </h4>
                        <p className={cn("mb-2 text-sm font-medium", colors.text)}>
                          {edu.degree}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {edu.period}
                          </span>
                          {edu.location && (
                            <span className="flex items-center gap-1">
                              <MapPin size={12} />
                              {edu.location}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Hover Glow */}
                    <div
                      className={cn(
                        "absolute inset-0 -z-10 rounded-2xl opacity-0 blur-xl transition-opacity duration-300",
                        colors.bg,
                        "group-hover:opacity-50"
                      )}
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Awards Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                <Award size={20} />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Honors & Awards
              </h3>
            </div>

            <div className="space-y-4">
              {awards.map((award, index) => {
                const colors = awardColors[award.type];
                return (
                  <motion.div
                    key={award.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className={cn(
                      "group relative rounded-2xl p-5",
                      "border backdrop-blur-sm",
                      colors.border,
                      colors.bg,
                      "transition-all duration-300",
                      "hover:shadow-lg",
                      colors.glow
                    )}
                  >
                    <div className="flex items-center gap-4">
                      {/* Trophy Icon */}
                      <div
                        className={cn(
                          "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl",
                          "bg-gradient-to-br from-amber-400/20 to-yellow-500/20",
                          colors.text
                        )}
                      >
                        {award.icon}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">
                            {award.title}
                          </h4>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                              colors.bg,
                              colors.text,
                              "border",
                              colors.border
                            )}
                          >
                            Gold
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {award.organization}
                        </p>
                        <p className={cn("text-xs font-medium", colors.text)}>
                          {award.year}
                        </p>
                      </div>

                      {/* Decorative Shine Effect */}
                      <div className="absolute right-4 top-4 h-8 w-8 rounded-full bg-gradient-to-br from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>

                    {/* Hover Glow */}
                    <div
                      className={cn(
                        "absolute inset-0 -z-10 rounded-2xl opacity-0 blur-xl transition-opacity duration-300",
                        colors.bg,
                        "group-hover:opacity-70"
                      )}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Languages Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className={cn(
                "mt-6 rounded-2xl p-5",
                "border border-white/10 bg-white/5",
                "backdrop-blur-sm"
              )}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 8 6 6" />
                    <path d="m4 14 6-6 2-3" />
                    <path d="M2 5h12" />
                    <path d="M7 2h1" />
                    <path d="m22 22-5-10-5 10" />
                    <path d="M14 18h6" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Languages</h4>
                  <p className="text-sm text-muted-foreground">
                    English - Basic communication
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
