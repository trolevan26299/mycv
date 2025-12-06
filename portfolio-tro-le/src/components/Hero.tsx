"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const roles = ["Fullstack Developer", "DevOps Engineer", "System Architect"];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && displayText === currentRole) {
      // Pause at full text
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === "") {
      // Move to next role
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting
          ? prev.slice(0, -1)
          : currentRole.slice(0, prev.length + 1)
      );
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />
        
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="container mx-auto px-6">
        {/* Two Column Layout */}
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-end order-1 lg:order-1"
          >
            <div className="relative">
              {/* Glowing Background */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-emerald-500 to-blue-500 blur-2xl opacity-40 animate-pulse" />
              
              {/* Avatar Container */}
              <div
                className={cn(
                  "relative h-64 w-64 sm:h-72 sm:w-72 lg:h-80 lg:w-80",
                  "rounded-full overflow-hidden",
                  "border-4 border-cyan-500/50",
                  "shadow-[0_0_60px_rgba(6,182,212,0.4)]",
                  "transition-all duration-500",
                  "hover:border-cyan-400/70 hover:shadow-[0_0_80px_rgba(6,182,212,0.5)]"
                )}
              >
                <Image
                  src="/avatar.jpg"
                  alt="Le Van Tro - Fullstack & DevOps Engineer"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Decorative Ring */}
              <div className="absolute -inset-4 rounded-full border border-cyan-500/20 animate-spin-slow" style={{ animationDuration: '20s' }} />
              <div className="absolute -inset-8 rounded-full border border-emerald-500/10" />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <div className="text-center lg:text-left order-2 lg:order-2">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-sm font-medium text-emerald-400">
                Available for new opportunities
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Le Van{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Tro
              </span>
            </motion.h1>

            {/* Typewriter Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6 h-10 flex items-center justify-center lg:justify-start"
            >
              <span className="text-xl font-medium text-muted-foreground sm:text-2xl">
                {displayText}
              </span>
              <span className="ml-1 inline-block h-7 w-0.5 animate-pulse bg-emerald-500" />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Building scalable product systems with a{" "}
              <span className="font-semibold text-foreground">
                product-centric mindset
              </span>
              . I manage the full SDLC—from{" "}
              <span className="font-semibold text-foreground">
                system architecture
              </span>{" "}
              to{" "}
              <span className="font-semibold text-foreground">
                CI/CD pipelines
              </span>
              , focusing on user experience and business value.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="https://github.com/trolevan26299"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl",
                  "border border-white/10 bg-white/5",
                  "text-muted-foreground transition-all duration-300",
                  "hover:bg-white/10 hover:text-foreground hover:border-white/20",
                  "cursor-pointer"
                )}
                aria-label="GitHub"
              >
                <Github size={22} />
              </a>
              <a
                href="https://linkedin.com/in/trolevan"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl",
                  "border border-white/10 bg-white/5",
                  "text-muted-foreground transition-all duration-300",
                  "hover:bg-white/10 hover:text-foreground hover:border-white/20",
                  "cursor-pointer"
                )}
                aria-label="LinkedIn"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="mailto:Trolevan26299@gmail.com"
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl",
                  "border border-white/10 bg-white/5",
                  "text-muted-foreground transition-all duration-300",
                  "hover:bg-white/10 hover:text-foreground hover:border-white/20",
                  "cursor-pointer"
                )}
                aria-label="Email"
              >
                <Mail size={22} />
              </a>
              <a
                href="/cv.pdf"
                download
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl",
                  "border border-white/10 bg-white/5",
                  "text-muted-foreground transition-all duration-300",
                  "hover:bg-white/10 hover:text-foreground hover:border-white/20",
                  "cursor-pointer"
                )}
                aria-label="Download CV"
              >
                <Download size={22} />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator - Hidden on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Scroll
            </span>
            <div className="h-10 w-6 rounded-full border-2 border-white/20 p-1">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="h-2 w-2 rounded-full bg-emerald-500"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
