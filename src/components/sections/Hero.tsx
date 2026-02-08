"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import TextScramble from "../animations/TextScramble";
import MagneticButton from "../animations/MagneticButton";
import { ArrowDown, ExternalLink, MessageCircle } from "lucide-react";

const roles = [
  "Frontend Developer",
  "Backend Engineer",
  "Mobile Developer",
  "Desktop Developer",
  "AI Engineer",
  "Cybersecurity Specialist",
];

const animatedTitles = [
  "Full-Stack Developer",
  "CyberSecurity Specialist",
  "Artificial Intelligence Researcher",
];

export default function Hero() {
  const t = useTranslations("hero");
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:gap-20">
        {/* Text Content */}
        <motion.div
          className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <motion.p
            className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {t("greeting")}
          </motion.p>

          <h1 className="mb-4 text-5xl font-bold leading-tight md:text-7xl lg:text-8xl">
            <TextScramble
              text={t("name")}
              className="gradient-text"
              delay={500}
              speed={40}
            />
          </h1>

          <div className="mb-6 pl-4 h-10 md:h-12 overflow-hidden">
            <motion.div
              animate={{ y: [0, -40, -80, 0] }}
              transition={{
                repeat: Infinity,
                duration: 6,
                times: [0, 0.33, 0.66, 1],
                ease: "easeInOut",
              }}
            >
              {animatedTitles.map((title, index) => (
                <div
                  key={index}
                  className="h-10 md:h-12 flex items-center justify-center lg:justify-start"
                >
                  <h2
                    className="text-xl font-semibold md:text-2xl whitespace-nowrap"
                    style={{ color: "var(--foreground)" }}
                  >
                    {title}
                  </h2>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Animated Role Badges */}
          <motion.div
            className="mb-8 flex flex-wrap justify-center gap-2 lg:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            {roles.map((role, i) => (
              <motion.span
                key={role}
                className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur-sm"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 + i * 0.1, type: "spring" }}
                whileHover={{
                  scale: 1.1,
                  borderColor: "var(--primary)",
                  color: "var(--primary)",
                }}
              >
                {role}
              </motion.span>
            ))}
          </motion.div>

          <motion.p
            className="mb-10 max-w-lg text-base leading-relaxed text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
          >
            {t("subtitle")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
          >
            <MagneticButton strength={0.3}>
              <motion.button
                className="group flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/40"
                onClick={() => scrollToSection("projects")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-hover
              >
                {t("cta_work")}
                <ExternalLink
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.button>
            </MagneticButton>

            <MagneticButton strength={0.3}>
              <motion.button
                className="group flex items-center gap-2 rounded-full border-2 border-border px-8 py-3.5 font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
                onClick={() => scrollToSection("contact")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-hover
              >
                {t("cta_contact")}
                <MessageCircle
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.button>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          className="relative flex-shrink-0"
          initial={{ opacity: 0, scale: 0.8, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <div className="animate-float relative">
            {/* Glow Ring */}
            <div className="animate-pulse-glow absolute -inset-4 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-30 blur-2xl" />

            {/* Rotating Border */}
            <motion.div
              className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              style={{ padding: "3px" }}
            >
              <div className="h-full w-full rounded-full bg-background" />
            </motion.div>

            {/* Image */}
            <div className="relative h-64 w-64 overflow-hidden rounded-full md:h-80 md:w-80 lg:h-96 lg:w-96">
              <Image
                src="/profile.jpg"
                alt="Hatem Telli"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
              />
            </div>
          </div>

          {/* Floating Decorative Elements */}
          <motion.div
            className="absolute -top-8 -right-8 h-20 w-20 rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-sm"
            animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-6 -left-6 h-16 w-16 rounded-full border border-secondary/20 bg-secondary/5 backdrop-blur-sm"
            animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 -right-12 h-12 w-12 rounded-xl border border-accent/20 bg-accent/5 backdrop-blur-sm"
            animate={{ x: [-5, 5, -5], y: [-5, 5, -5] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="text-xs text-muted-foreground">{t("scroll")}</span>
        <motion.div
          className="animate-bounce-subtle"
          data-hover
          onClick={() => scrollToSection("about")}
        >
          <ArrowDown size={20} className="text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
