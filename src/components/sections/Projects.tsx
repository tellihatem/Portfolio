"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import TiltCard from "../animations/TiltCard";
import MagneticButton from "../animations/MagneticButton";

const projects = [
  {
    key: "focuslock",
    repo: "https://github.com/tellihatem/FocusLock",
    gradient: "from-blue-600 to-cyan-500",
    image: "https://opengraph.githubassets.com/1/tellihatem/FocusLock",
  },
  {
    key: "custom",
    repo: "https://github.com/tellihatem/Custom",
    gradient: "from-purple-600 to-pink-500",
    image: "https://opengraph.githubassets.com/1/tellihatem/Custom",
  },
  {
    key: "thodz",
    repo: "https://github.com/tellihatem/THODZ_Social_Media",
    gradient: "from-green-600 to-emerald-500",
    image: "https://opengraph.githubassets.com/1/tellihatem/THODZ_Social_Media",
  },
  {
    key: "medicare",
    repo: "https://github.com/tellihatem/Medicare",
    gradient: "from-orange-600 to-amber-500",
    image: "https://opengraph.githubassets.com/1/tellihatem/Medicare",
  },
];

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-20 text-center">
            <motion.span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              {t("subtitle")}
            </motion.span>
            <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">
              <span className="gradient-text">{t("title")}</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <ScrollReveal key={project.key} delay={i * 0.15}>
              <TiltCard
                className="group h-full rounded-2xl border border-border bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-transparent hover:shadow-2xl"
                tiltAmount={8}
              >
                {/* Project Image / Gradient Header */}
                <div className="relative h-52 overflow-hidden rounded-t-2xl">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
                  />
                  {/* Subtle grid pattern overlay */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <span className="text-3xl font-black text-white drop-shadow-xl md:text-4xl">
                      {t(`items.${project.key}.title`)}
                    </span>
                  </motion.div>

                  {/* Animated overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/10"
                  />
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3 className="mb-3 text-xl font-bold text-card-foreground transition-colors group-hover:text-primary">
                    {t(`items.${project.key}.title`)}
                  </h3>

                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {t(`items.${project.key}.description`)}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <MagneticButton strength={0.3}>
                      <motion.a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary hover:text-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        data-hover
                      >
                        <Github size={16} />
                        {t("view_code")}
                      </motion.a>
                    </MagneticButton>
                  </div>
                </div>

                {/* Hover Glow */}
                <div
                  className={`absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-15`}
                />
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        {/* View All Projects Button */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 flex justify-center">
            <MagneticButton strength={0.3}>
              <motion.a
                href="https://github.com/tellihatem"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-full border border-border bg-card/50 px-8 py-4 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-hover
              >
                <Github size={20} />
                {t("view_all")}
                <ExternalLink size={16} className="text-muted-foreground transition-colors group-hover:text-primary" />
              </motion.a>
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
