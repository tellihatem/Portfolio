"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import ScrollReveal from "../animations/ScrollReveal";
import {
  Clock,
  FolderKanban,
  BadgeCheck,
  Zap,
  Globe,
  Smartphone,
  GraduationCap,
  Shield,
  AppWindow,
  Brain,
  KeyRound,
  Bot,
  Eye,
  CreditCard,
} from "lucide-react";

const statIcons = [Clock, FolderKanban, BadgeCheck, Zap];
const statKeys = ["experience", "projects", "quality", "solver"] as const;
const statGradients = [
  "from-blue-500 to-cyan-500",
  "from-purple-500 to-pink-500",
  "from-green-500 to-emerald-500",
  "from-orange-500 to-amber-500",
];

const timelineIcons = [
  Globe,
  Smartphone,
  GraduationCap,
  Shield,
  AppWindow,
  Brain,
  KeyRound,
  Bot,
  Eye,
  CreditCard,
];

const timelineColors = [
  "from-blue-500 to-cyan-500",
  "from-purple-500 to-pink-500",
  "from-emerald-500 to-green-500",
  "from-red-500 to-orange-500",
  "from-orange-500 to-amber-500",
  "from-pink-500 to-rose-500",
  "from-yellow-500 to-amber-500",
  "from-green-500 to-teal-500",
  "from-violet-500 to-purple-500",
  "from-blue-600 to-indigo-500",
];

export default function About() {
  const t = useTranslations("about");

  const timelineItems = Array.from({ length: 10 }, (_, i) => ({
    year: t(`timeline.items.${i}.year`),
    title: t(`timeline.items.${i}.title`),
    description: t(`timeline.items.${i}.description`),
  }));

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">
              <span className="gradient-text">{t("title")}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {t("subtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Cards */}
        <ScrollReveal delay={0.15}>
          <div className="mb-24 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
            {statKeys.map((key, i) => {
              const Icon = statIcons[i];
              const gradient = statGradients[i];
              return (
                <motion.div
                  key={key}
                  className="group relative rounded-2xl border border-border bg-card/50 p-6 text-center backdrop-blur-sm md:p-8"
                  whileHover={{
                    scale: 1.05,
                    borderColor: "var(--primary)",
                    boxShadow: "0 0 30px var(--glow)",
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div
                    className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
                  >
                    <Icon size={22} />
                  </div>
                  <div className="text-3xl font-extrabold text-foreground md:text-4xl">
                    {t(`stats.${key}.number`)}
                  </div>
                  <div className="mt-1 text-sm font-bold text-foreground">
                    {t(`stats.${key}.label`)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t(`stats.${key}.sublabel`)}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Career Timeline */}
        <ScrollReveal delay={0.2}>
          <div className="mb-12 text-center">
            <h3 className="text-3xl font-bold md:text-4xl">
              {t("timeline.title")}{" "}
              <span className="gradient-text">{t("timeline.title_highlight")}</span>
            </h3>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Center Timeline Line */}
          <motion.div
            className="absolute left-6 top-0 h-full w-0.5 bg-gradient-to-b from-primary via-secondary to-accent md:left-1/2 md:-translate-x-1/2"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-12 md:space-y-16">
            {timelineItems.map((item, i) => {
              const Icon = timelineIcons[i];
              const gradient = timelineColors[i];
              const isLeft = i % 2 === 0;

              return (
                <ScrollReveal
                  key={`${item.year}-${i}`}
                  delay={0.1 + i * 0.08}
                  direction={isLeft ? "left" : "right"}
                >
                  <div className="relative flex items-start gap-6 pl-2 md:pl-0">
                    {/* Mobile: always left-aligned; Desktop: alternating */}

                    {/* Desktop left card */}
                    <div
                      className={`hidden md:flex md:w-1/2 ${
                        isLeft ? "justify-end pr-10" : ""
                      }`}
                    >
                      {isLeft && (
                        <motion.div
                          className="w-full max-w-md rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm"
                          whileHover={{
                            borderColor: "var(--primary)",
                            boxShadow: "0 0 30px var(--glow)",
                            x: -6,
                          }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <div className="mb-3 flex items-center gap-3">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white`}
                            >
                              <Icon size={18} />
                            </div>
                            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                              {item.year}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-foreground">{item.title}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </div>

                    {/* Center dot - desktop */}
                    <div className="absolute left-6 z-10 hidden md:left-1/2 md:flex md:-translate-x-1/2">
                      <motion.div
                        className="flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-primary bg-background"
                        whileHover={{
                          scale: 1.6,
                          boxShadow: "0 0 20px var(--glow)",
                        }}
                      >
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </motion.div>
                    </div>

                    {/* Mobile dot */}
                    <motion.div
                      className="relative z-10 mt-2 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background md:hidden"
                      whileHover={{ scale: 1.3 }}
                    >
                      <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                    </motion.div>

                    {/* Mobile card */}
                    <motion.div
                      className="flex-1 rounded-2xl border border-border bg-card/50 p-5 backdrop-blur-sm md:hidden"
                      whileHover={{
                        borderColor: "var(--primary)",
                        boxShadow: "0 0 30px var(--glow)",
                      }}
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white`}
                        >
                          <Icon size={16} />
                        </div>
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                          {item.year}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-foreground">{item.title}</h4>
                      <p className="mt-1.5 text-sm text-muted-foreground">{item.description}</p>
                    </motion.div>

                    {/* Desktop right card */}
                    <div
                      className={`hidden md:flex md:w-1/2 ${
                        !isLeft ? "justify-start pl-10" : ""
                      }`}
                    >
                      {!isLeft && (
                        <motion.div
                          className="w-full max-w-md rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm"
                          whileHover={{
                            borderColor: "var(--primary)",
                            boxShadow: "0 0 30px var(--glow)",
                            x: 6,
                          }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <div className="mb-3 flex items-center gap-3">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white`}
                            >
                              <Icon size={18} />
                            </div>
                            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                              {item.year}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-foreground">{item.title}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
