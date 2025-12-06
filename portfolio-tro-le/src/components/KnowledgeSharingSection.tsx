"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  ExternalLink,
  ArrowUpRight,
  BookOpen,
  PenTool,
  Newspaper,
  Code2,
  Cloud,
  Server,
  Database,
  Layers,
} from "lucide-react";

interface Article {
  id: string;
  title: string;
  url: string;
  icon: React.ReactNode;
  category: string;
}

interface Platform {
  id: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  icon: React.ReactNode;
  accentColor: string;
  buttonText: string;
  articles: Article[];
}

const platforms: Platform[] = [
  {
    id: "codeeasy",
    name: "CodeEasy.blog",
    tagline: "My Personal Brand",
    description:
      "In-depth articles about System Design, DevOps, and Microservices architecture.",
    url: "https://codeeasy.blog",
    icon: <Code2 size={24} />,
    accentColor: "emerald",
    buttonText: "Visit CodeEasy.blog",
    articles: [
      {
        id: "mfe",
        title: "Micro Frontend Architecture - Hướng dẫn toàn diện 2025",
        url: "https://codeeasy.blog/blog/micro-frontend-architecture-guide",
        icon: <Layers size={18} />,
        category: "Architecture",
      },
      {
        id: "aws",
        title: "DevOps on AWS: Optimizing S3 & CloudFront",
        url: "https://codeeasy.blog/blog/devops-on-aws-s3-cloudfront-lambda",
        icon: <Cloud size={18} />,
        category: "DevOps",
      },
      {
        id: "kong",
        title: "API Gateway with Kong - Giải pháp cho Microservices",
        url: "https://codeeasy.blog/blog/apigateway-with-kong",
        icon: <Server size={18} />,
        category: "Microservices",
      },
    ],
  },
  {
    id: "viblo",
    name: "Viblo Community",
    tagline: "@trolevan2699",
    description: "Sharing knowledge with the Vietnamese developer community.",
    url: "https://viblo.asia/u/trolevan2699",
    icon: <PenTool size={24} />,
    accentColor: "blue",
    buttonText: "Follow on Viblo",
    articles: [
      {
        id: "ec2",
        title: "DevOps trên AWS 02: Làm quen với EC2",
        url: "https://viblo.asia/p/devops-tren-aws-02-lam-quen-voi-ec2-elastic-compute-cloud-kNLr3d7wVgA",
        icon: <Cloud size={18} />,
        category: "AWS",
      },
      {
        id: "mongo",
        title: "Triển khai MongoDB Sharded Cluster",
        url: "https://viblo.asia/p/cac-phuong-phap-trien-khai-mongodb-database-tu-standalone-den-sharded-cluster-bNVQGGl2JvR",
        icon: <Database size={18} />,
        category: "Database",
      },
    ],
  },
];

const accentColors: Record<
  string,
  { bg: string; border: string; text: string; gradient: string }
> = {
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    gradient: "from-emerald-500 to-cyan-500",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-400",
    gradient: "from-blue-500 to-indigo-500",
  },
};

export default function KnowledgeSharingSection() {
  return (
    <section className="relative py-24 overflow-hidden bg-black/40">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-black/50 to-background" />
        <div className="absolute top-1/2 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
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
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-400">
            <BookOpen size={16} />
            Tech Blogger
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Knowledge Sharing &{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Community
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Actively contributing to the developer community through technical
            writing and knowledge sharing
          </p>
        </motion.div>

        {/* Two Column Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {platforms.map((platform, platformIndex) => {
            const colors = accentColors[platform.accentColor];
            return (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: platformIndex * 0.1 }}
                className={cn(
                  "group relative rounded-3xl p-6 sm:p-8",
                  "border border-white/10 bg-white/5",
                  "backdrop-blur-sm",
                  "transition-all duration-300",
                  "hover:bg-white/10 hover:border-white/20"
                )}
              >
                {/* Platform Header */}
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-2xl",
                        `bg-gradient-to-br ${colors.gradient}`,
                        "text-white shadow-lg",
                        colors.bg.replace("bg-", "shadow-")
                      )}
                    >
                      {platform.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {platform.name}
                      </h3>
                      <p className={cn("text-sm font-medium", colors.text)}>
                        {platform.tagline}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="mb-6 text-muted-foreground">
                  {platform.description}
                </p>

                {/* Articles */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Newspaper size={16} className={colors.text} />
                    Featured Articles
                  </div>
                  {platform.articles.map((article, articleIndex) => (
                    <motion.a
                      key={article.id}
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: platformIndex * 0.1 + articleIndex * 0.05,
                      }}
                      className={cn(
                        "group/article relative flex items-center gap-3 rounded-xl p-3",
                        "border border-white/5 bg-white/5",
                        "transition-all duration-200",
                        "hover:bg-white/10 hover:border-white/10",
                        "cursor-pointer"
                      )}
                    >
                      {/* Article Icon */}
                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                          colors.bg,
                          colors.text
                        )}
                      >
                        {article.icon}
                      </div>

                      {/* Article Content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground pr-6 line-clamp-2 sm:truncate sm:line-clamp-none">
                          {article.title}
                        </p>
                        <span
                          className={cn(
                            "text-xs font-medium",
                            colors.text,
                            "opacity-70"
                          )}
                        >
                          {article.category}
                        </span>
                      </div>

                      {/* Arrow Icon */}
                      <ArrowUpRight
                        size={16}
                        className={cn(
                          "absolute right-3 top-1/2 -translate-y-1/2",
                          "text-muted-foreground opacity-0",
                          "transition-all duration-200",
                          "group-hover/article:opacity-100 group-hover/article:translate-x-1 group-hover/article:-translate-y-2"
                        )}
                      />
                    </motion.a>
                  ))}
                </div>

                {/* CTA Button */}
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3",
                    `bg-gradient-to-r ${colors.gradient}`,
                    "text-sm font-semibold text-white",
                    "shadow-lg transition-all duration-300",
                    "hover:shadow-xl hover:scale-[1.02]",
                    "cursor-pointer"
                  )}
                >
                  {platform.buttonText}
                  <ExternalLink
                    size={16}
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                  />
                </a>

                {/* Hover Glow */}
                <div
                  className={cn(
                    "absolute inset-0 -z-10 rounded-3xl opacity-0 blur-2xl transition-opacity duration-300",
                    colors.bg,
                    "group-hover:opacity-50"
                  )}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 text-center"
        >
          {[
            { value: "20+", label: "Articles Published" },
            { value: "2", label: "Active Platforms" },
            { value: "1K+", label: "Monthly Readers" },
          ].map((stat) => (
            <div key={stat.label} className="px-4">
              <div className="text-2xl font-bold text-foreground sm:text-3xl">
                <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                  {stat.value}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
