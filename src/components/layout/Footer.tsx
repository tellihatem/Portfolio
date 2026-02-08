"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Code2,
  Mail,
  MapPin,
  Heart,
  Coffee,
  ArrowUp,
  Zap,
  Sparkles,
  Circle,
  Briefcase,
} from "lucide-react";
import MagneticButton from "../animations/MagneticButton";

const socials = [
  { icon: Github, href: "https://github.com/tellihatem", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/tellihatem", label: "LinkedIn" },
  { icon: Mail, href: "mailto:7atemtelli@gmail.com", label: "Email" },
];

const navItems = ["home", "about", "skills", "projects", "contact"] as const;

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-card/50 backdrop-blur-sm">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Column 1: Branding */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
                <Code2 size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Hatem Telli</h3>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Full-Stack Developer
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("bio")}
            </p>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={14} className="text-primary" />
              <span>{t("location")}</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <MagneticButton key={label} strength={0.4}>
                  <motion.a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted/50 text-muted-foreground transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    data-hover
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </motion.a>
                </MagneticButton>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
              <Zap size={16} className="text-primary" />
              {t("quick_links")}
            </h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item}>
                  <motion.button
                    className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    onClick={() => scrollToSection(item)}
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    data-hover
                  >
                    <Circle size={6} className="fill-primary text-primary" />
                    {nav(item)}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Let's Connect */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
              <Sparkles size={16} className="text-primary" />
              {t("connect")}
            </h3>

            <div className="space-y-4">
              {/* Available badge */}
              <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 px-4 py-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                </span>
                <span className="text-sm font-medium text-foreground">{t("available")}</span>
              </div>

              {/* Open to opportunities */}
              <div className="flex items-center gap-3 px-1 text-sm text-muted-foreground">
                <Briefcase size={16} className="text-muted-foreground" />
                <span>{t("open")}</span>
              </div>

              {/* CTA Button */}
              <MagneticButton strength={0.2}>
                <motion.button
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30"
                  onClick={() => scrollToSection("contact")}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  data-hover
                >
                  <Mail size={16} />
                  {t("get_in_touch")}
                </motion.button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          {/* Scroll to top button */}
          <div className="flex justify-center -mt-5">
            <MagneticButton strength={0.3}>
              <motion.button
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-lg transition-all hover:border-primary hover:text-primary"
                onClick={scrollToTop}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                data-hover
                aria-label="Scroll to top"
              >
                <ArrowUp size={18} />
              </motion.button>
            </MagneticButton>
          </div>

          {/* Bottom row */}
          <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <span>{t("designed")}</span>
              <Heart size={14} className="text-red-500" fill="currentColor" />
              <span>{t("and")}</span>
              <Coffee size={14} className="text-amber-500" />
              <span>{t("by")}</span>
              <span className="font-semibold text-foreground">Hatem Telli</span>
            </div>

            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Hatem Telli. {t("rights")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
