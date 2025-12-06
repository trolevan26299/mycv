"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Globe,
  MessageCircle,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";

interface ContactInfo {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
  copyable?: boolean;
}

interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  color: string;
}

const contactInfo: ContactInfo[] = [
  {
    id: "email",
    label: "Email",
    value: "Trolevan26299@gmail.com",
    href: "mailto:Trolevan26299@gmail.com",
    icon: <Mail size={20} />,
    copyable: true,
  },
  {
    id: "phone",
    label: "Phone",
    value: "0379 828 026",
    href: "tel:+84379828026",
    icon: <Phone size={20} />,
    copyable: true,
  },
  {
    id: "location",
    label: "Location",
    value: "Da Nang City, Vietnam",
    href: "https://maps.google.com/?q=Da+Nang,+Vietnam",
    icon: <MapPin size={20} />,
  },
  {
    id: "website",
    label: "Portfolio",
    value: "cv.andrewdev.pro",
    href: "https://cv.andrewdev.pro",
    icon: <Globe size={20} />,
  },
];

const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/trolevan26299",
    icon: <Github size={22} />,
    color: "hover:bg-gray-700 hover:text-white",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/trolevan",
    icon: <Linkedin size={22} />,
    color: "hover:bg-blue-600 hover:text-white",
  },
  {
    id: "viblo",
    label: "Viblo",
    href: "https://viblo.asia/u/trolevan2699",
    icon: <MessageCircle size={22} />,
    color: "hover:bg-blue-500 hover:text-white",
  },
  {
    id: "blog",
    label: "Blog",
    href: "https://codeeasy.blog",
    icon: <Globe size={22} />,
    color: "hover:bg-emerald-600 hover:text-white",
  },
];

export default function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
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
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-400">
            <Send size={16} />
            Get In Touch
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Let&apos;s Work{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="mx-auto max-w-4xl">
          {/* Contact Cards Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12 grid gap-4 sm:grid-cols-2"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.id}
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
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-400">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {info.label}
                      </p>
                      <a
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm font-semibold text-foreground transition-colors hover:text-cyan-400 cursor-pointer"
                      >
                        {info.value}
                      </a>
                    </div>
                  </div>

                  {info.copyable && (
                    <button
                      onClick={() => handleCopy(info.value.replace(/\s/g, ""), info.id)}
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg",
                        "border border-white/10 bg-white/5",
                        "text-muted-foreground transition-all duration-200",
                        "hover:bg-white/10 hover:text-foreground",
                        "cursor-pointer"
                      )}
                      aria-label={`Copy ${info.label}`}
                    >
                      {copiedId === info.id ? (
                        <Check size={16} className="text-emerald-400" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  )}
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 -z-10 rounded-2xl bg-cyan-500/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-50" />
              </motion.div>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-12"
          >
            <p className="mb-4 text-center text-sm font-medium text-muted-foreground">
              Connect with me on
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex items-center gap-2 rounded-xl px-4 py-3",
                    "border border-white/10 bg-white/5",
                    "text-muted-foreground transition-all duration-300",
                    social.color,
                    "cursor-pointer"
                  )}
                >
                  {social.icon}
                  <span className="text-sm font-medium">{social.label}</span>
                  <ArrowUpRight
                    size={14}
                    className="opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center"
          >
            <div
              className={cn(
                "inline-block rounded-2xl p-8",
                "border border-white/10 bg-gradient-to-br from-white/5 to-white/10",
                "backdrop-blur-sm"
              )}
            >
              <h3 className="mb-2 text-xl font-bold text-foreground">
                Ready to start a project?
              </h3>
              <p className="mb-6 text-muted-foreground">
                Let&apos;s discuss how I can help bring your ideas to life.
              </p>
              <a
                href="mailto:Trolevan26299@gmail.com?subject=Project%20Inquiry&body=Hi%20Tro,%0A%0AI'd%20like%20to%20discuss%20a%20project%20with%20you.%0A%0ABest%20regards"
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-8 py-4",
                  "bg-gradient-to-r from-cyan-500 to-emerald-500",
                  "text-base font-semibold text-white",
                  "shadow-lg shadow-cyan-500/25",
                  "transition-all duration-300",
                  "hover:shadow-cyan-500/40 hover:scale-[1.02]",
                  "cursor-pointer"
                )}
              >
                <Mail size={20} />
                Send Me an Email
              </a>
            </div>
          </motion.div>
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20 text-center"
        >
          <p className="text-sm text-muted-foreground">
            Designed & Built by{" "}
            <span className="font-semibold text-foreground">Le Van Tro</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
