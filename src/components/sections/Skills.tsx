"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import ScrollReveal from "../animations/ScrollReveal";
import TiltCard from "../animations/TiltCard";
import {
  Globe,
  Smartphone,
  AppWindow,
  Brain,
  Bot,
  Shield,
} from "lucide-react";

const skillIcons = {
  web: Globe,
  mobile: Smartphone,
  desktop: AppWindow,
  ml: Brain,
  automation: Bot,
  cybersecurity: Shield,
};

const skillColors = {
  web: "from-blue-500 to-cyan-500",
  mobile: "from-purple-500 to-pink-500",
  desktop: "from-orange-500 to-amber-500",
  ml: "from-pink-500 to-rose-500",
  automation: "from-green-500 to-emerald-500",
  cybersecurity: "from-red-500 to-orange-500",
};

const domains = [
  "web",
  "mobile",
  "desktop",
  "ml",
  "automation",
  "cybersecurity",
] as const;


export default function Skills() {
  const t = useTranslations("skills");

  return (
    <section id="skills" className="relative py-32 px-6">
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

        {/* Skills Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((domain, i) => {
            const Icon = skillIcons[domain];
            const gradient = skillColors[domain];

            return (
              <ScrollReveal key={domain} delay={i * 0.1}>
                <TiltCard
                  className="group h-full rounded-2xl border border-border bg-card/80 p-8 transition-all duration-300 hover:border-primary/50"
                  tiltAmount={10}
                >
                  {/* Icon + Title Row */}
                  <div className="mb-4 flex items-center gap-4">
                    <motion.div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg shadow-black/20`}
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon size={28} strokeWidth={1.5} />
                    </motion.div>
                    <h3 className="text-xl font-bold text-card-foreground">
                      {t(`domains.${domain}.title`)}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                    {t(`domains.${domain}.description`)}
                  </p>

                  {/* Capability Tags */}
                  <div className="flex flex-wrap gap-2">
                    {(t(`domains.${domain}.tags`) as string)
                      .split(", ")
                      .map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>

                  {/* Hover Glow - no blur to keep text crisp */}
                  <div
                    className={`absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-10`}
                  />
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
