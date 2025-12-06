"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  Server,
  Cloud,
  Layout,
  Cpu,
  Database,
  Container,
  GitBranch,
  Activity,
  Gauge,
  Workflow,
  Boxes,
  Shield,
  Zap,
  Code2,
  Palette,
  Bot,
  Terminal,
  Layers,
  Globe,
  Settings,
} from "lucide-react";
import {
  SiNestjs,
  SiExpress,
  SiApachekafka,
  SiKong,
  SiKubernetes,
  SiTerraform,
  SiJenkins,
  SiGooglecloud,
  SiAmazonwebservices,
  SiDocker,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiPrometheus,
  SiGrafana,
  SiGitlab,
  SiMongodb,
  SiRedis,
  SiElasticsearch,
  SiPostgresql,
} from "react-icons/si";

interface Skill {
  name: string;
  icon: React.ReactNode;
  color?: string;
}

interface SkillCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend & Core",
    icon: <Server size={18} />,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    skills: [
      { name: "NestJS", icon: <SiNestjs className="text-[#E0234E]" /> },
      { name: "ExpressJS", icon: <SiExpress /> },
      { name: "Kafka", icon: <SiApachekafka /> },
      { name: "Kong Gateway", icon: <SiKong className="text-[#003459]" /> },
      { name: "Microservices", icon: <Boxes size={18} /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
      { name: "MySQL", icon: <Database size={18} className="text-[#4479A1]" /> },
      { name: "Redis", icon: <SiRedis className="text-[#DC382D]" /> },
      { name: "Elasticsearch", icon: <SiElasticsearch className="text-[#005571]" /> },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    icon: <Cloud size={18} />,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    skills: [
      { name: "Kubernetes", icon: <SiKubernetes className="text-[#326CE5]" /> },
      { name: "Terraform", icon: <SiTerraform className="text-[#7B42BC]" /> },
      { name: "Jenkins", icon: <SiJenkins className="text-[#D24939]" /> },
      { name: "Google Cloud", icon: <SiGooglecloud className="text-[#4285F4]" /> },
      { name: "AWS", icon: <SiAmazonwebservices className="text-[#FF9900]" /> },
      { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
      { name: "GitLab CI", icon: <SiGitlab className="text-[#FC6D26]" /> },
      { name: "GitHub Actions", icon: <GitBranch size={18} /> },
      { name: "Ansible", icon: <Settings size={18} className="text-[#EE0000]" /> },
      { name: "MinIO", icon: <Database size={18} className="text-[#C72E49]" /> },
      { name: "Prometheus", icon: <SiPrometheus className="text-[#E6522C]" /> },
      { name: "Grafana", icon: <SiGrafana className="text-[#F46800]" /> },
      { name: "Alertmanager", icon: <Gauge size={18} className="text-[#E6522C]" /> },
      { name: "ELK Stack", icon: <Activity size={18} className="text-[#005571]" /> },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: <Layout size={18} />,
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30",
    skills: [
      { name: "React", icon: <Code2 size={18} className="text-[#61DAFB]" /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
      { name: "Shadcn UI", icon: <Palette size={18} /> },
      { name: "MUI", icon: <Layers size={18} className="text-[#007FFF]" /> },
      { name: "Ant Design", icon: <Layers size={18} className="text-[#1890FF]" /> },
      { name: "Chakra UI", icon: <Zap size={18} className="text-[#319795]" /> },
      { name: "Redux Toolkit", icon: <SiRedux className="text-[#764ABC]" /> },
      { name: "Redux Thunk", icon: <SiRedux className="text-[#764ABC]" /> },
      { name: "Redux Saga", icon: <SiRedux className="text-[#999999]" /> },
      { name: "MobX", icon: <Workflow size={18} className="text-[#FF9955]" /> },
      { name: "TanStack Table", icon: <Database size={18} /> },
      { name: "Web3.js", icon: <Globe size={18} className="text-[#F16822]" /> },
    ],
  },
  {
    id: "tools",
    label: "Tools & AI IDE",
    icon: <Cpu size={18} />,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
    skills: [
      { name: "Cursor IDE", icon: <Bot size={18} className="text-purple-400" /> },
      { name: "Windsurf", icon: <Terminal size={18} className="text-blue-400" /> },
      { name: "Antigravity", icon: <Zap size={18} className="text-orange-400" /> },
      { name: "Rancher", icon: <Boxes size={18} className="text-[#0075A8]" /> },
      { name: "N8N", icon: <Workflow size={18} className="text-[#EA4B71]" /> },
      { name: "ClickUp", icon: <Layers size={18} className="text-[#7B68EE]" /> },
      { name: "Jira", icon: <Workflow size={18} className="text-[#0052CC]" /> },
      { name: "Telegram Bot", icon: <Bot size={18} className="text-[#0088CC]" /> },
      { name: "Telegram WebApp", icon: <Globe size={18} className="text-[#0088CC]" /> },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 h-96 w-96 -translate-y-1/2 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute top-1/2 right-0 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />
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
          <span className="mb-4 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-400">
            Tech Stack
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Skills &{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            5+ years of experience with modern technologies across the full stack
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Tabs defaultValue="backend" className="w-full">
            {/* Tab List */}
            <TabsList className="mx-auto mb-12 flex h-auto w-full max-w-3xl flex-wrap justify-center gap-2 bg-transparent p-0">
              {skillCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className={cn(
                    "group flex items-center gap-2 rounded-xl px-4 py-3",
                    "border border-white/10 bg-white/5",
                    "text-sm font-medium text-muted-foreground",
                    "transition-all duration-300",
                    "hover:bg-white/10 hover:text-foreground",
                    "data-[state=active]:border-transparent",
                    `data-[state=active]:${category.bgColor}`,
                    `data-[state=active]:${category.color}`,
                    "cursor-pointer"
                  )}
                  style={{
                    // Override for active state colors
                  }}
                >
                  <span
                    className={cn(
                      "transition-colors duration-300",
                      "group-data-[state=active]:text-current"
                    )}
                  >
                    {category.icon}
                  </span>
                  <span className="hidden sm:inline">{category.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Tab Contents */}
            {skillCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={category.id}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    className="mx-auto max-w-4xl"
                  >
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                      {category.skills.map((skill, index) => (
                        <motion.div
                          key={skill.name}
                          variants={itemVariants}
                          className={cn(
                            "group relative flex items-center gap-3 rounded-xl p-4",
                            "border border-white/10 bg-white/5",
                            "transition-all duration-300",
                            "hover:bg-white/10 hover:border-white/20",
                            "hover:shadow-lg hover:shadow-black/20",
                            "cursor-pointer"
                          )}
                        >
                          {/* Skill Icon */}
                          <div
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                              category.bgColor,
                              "text-xl transition-transform duration-300 group-hover:scale-110"
                            )}
                          >
                            {skill.icon}
                          </div>

                          {/* Skill Name */}
                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>

                          {/* Hover Glow Effect */}
                          <div
                            className={cn(
                              "absolute inset-0 -z-10 rounded-xl opacity-0 blur-xl transition-opacity duration-300",
                              category.bgColor,
                              "group-hover:opacity-50"
                            )}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {[
            { value: "5+", label: "Years Experience" },
            { value: "30+", label: "Technologies" },
            { value: "15+", label: "Projects Delivered" },
            { value: "3", label: "Cloud Platforms" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "relative rounded-2xl p-6 text-center",
                "border border-white/10 bg-white/5",
                "transition-all duration-300 hover:bg-white/10"
              )}
            >
              <div className="mb-2 text-3xl font-bold text-foreground sm:text-4xl">
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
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
