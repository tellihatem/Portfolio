"use client";

import { useTranslations } from "next-intl";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle, AlertCircle, Github, Linkedin, Code2, BarChart3 } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import MagneticButton from "../animations/MagneticButton";

const socials = [
  { icon: Github, href: "https://github.com/tellihatem", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/tellihatem", label: "LinkedIn" },
  { icon: BarChart3, href: "https://kaggle.com/hatemtelli", label: "Kaggle" },
  { icon: Code2, href: "https://dev.to/tellihatem", label: "Dev.to" },
];

type FormStatus = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const t = useTranslations("contact");
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [focused, setFocused] = useState<string | null>(null);
  const [filled, setFilled] = useState<Record<string, boolean>>({});

  const isActive = (field: string) => focused === field || filled[field];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"
      );
      setStatus("success");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="relative py-32 px-6">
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

        <div className="mx-auto grid max-w-5xl gap-16 lg:grid-cols-2">
          {/* Contact Form */}
          <ScrollReveal delay={0.1}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Name Field */}
              <div className="relative">
                <motion.label
                  className={`pointer-events-none absolute left-4 z-10 font-medium ${
                    isActive("name")
                      ? "text-primary bg-background px-2 rounded"
                      : "text-muted-foreground"
                  }`}
                  animate={{
                    top: isActive("name") ? -10 : 14,
                    fontSize: isActive("name") ? "11px" : "14px",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {t("name")}
                </motion.label>
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder=" "
                  className="w-full rounded-xl border border-border bg-card/50 px-4 py-3.5 text-foreground backdrop-blur-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  onFocus={() => setFocused("name")}
                  onBlur={(e) => {
                    setFocused(null);
                    setFilled((prev) => ({ ...prev, name: !!e.target.value }));
                  }}
                />
              </div>

              {/* Email Field */}
              <div className="relative">
                <motion.label
                  className={`pointer-events-none absolute left-4 z-10 font-medium ${
                    isActive("email")
                      ? "text-primary bg-background px-2 rounded"
                      : "text-muted-foreground"
                  }`}
                  animate={{
                    top: isActive("email") ? -10 : 14,
                    fontSize: isActive("email") ? "11px" : "14px",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {t("email")}
                </motion.label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder=" "
                  className="w-full rounded-xl border border-border bg-card/50 px-4 py-3.5 text-foreground backdrop-blur-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  onFocus={() => setFocused("email")}
                  onBlur={(e) => {
                    setFocused(null);
                    setFilled((prev) => ({ ...prev, email: !!e.target.value }));
                  }}
                />
              </div>

              {/* Message Field */}
              <div className="relative">
                <motion.label
                  className={`pointer-events-none absolute left-4 z-10 font-medium ${
                    isActive("message")
                      ? "text-primary bg-background px-2 rounded"
                      : "text-muted-foreground"
                  }`}
                  animate={{
                    top: isActive("message") ? -10 : 14,
                    fontSize: isActive("message") ? "11px" : "14px",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {t("message")}
                </motion.label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder=" "
                  className="w-full resize-none rounded-xl border border-border bg-card/50 px-4 py-3.5 text-foreground backdrop-blur-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  onFocus={() => setFocused("message")}
                  onBlur={(e) => {
                    setFocused(null);
                    setFilled((prev) => ({ ...prev, message: !!e.target.value }));
                  }}
                />
              </div>

              {/* Hidden field for recipient email */}
              <input type="hidden" name="to_email" value="7atemtelli@gmail.com" />

              {/* Submit Button */}
              <MagneticButton strength={0.2}>
                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/40 disabled:opacity-70"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-hover
                >
                  <AnimatePresence mode="wait">
                    {status === "idle" && (
                      <motion.span
                        key="idle"
                        className="flex items-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        {t("send")}
                        <Send size={16} className="transition-transform group-hover:translate-x-1" />
                      </motion.span>
                    )}
                    {status === "sending" && (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        {t("sending")}
                      </motion.span>
                    )}
                    {status === "success" && (
                      <motion.span
                        key="success"
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <CheckCircle size={16} />
                        {t("success")}
                      </motion.span>
                    )}
                    {status === "error" && (
                      <motion.span
                        key="error"
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <AlertCircle size={16} />
                        {t("error")}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </MagneticButton>
            </form>
          </ScrollReveal>

          {/* Social Links & Info */}
          <ScrollReveal delay={0.3} direction="right">
            <div className="flex h-full flex-col justify-center">
              <div className="rounded-2xl border border-border bg-card/50 p-8 backdrop-blur-sm">
                <h3 className="mb-6 text-2xl font-bold">
                  {"Let's"} Connect
                </h3>
                <p className="mb-8 text-muted-foreground">
                  Feel free to reach out through the form or connect with me on social media.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {socials.map(({ icon: Icon, href, label }) => (
                    <MagneticButton key={label} strength={0.3}>
                      <motion.a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-4 text-muted-foreground transition-all hover:border-primary hover:text-primary"
                        whileHover={{
                          scale: 1.05,
                          boxShadow: "0 0 30px var(--glow)",
                        }}
                        whileTap={{ scale: 0.95 }}
                        data-hover
                      >
                        <Icon size={20} />
                        <span className="text-sm font-medium">{label}</span>
                      </motion.a>
                    </MagneticButton>
                  ))}
                </div>

                {/* Email Direct */}
                <motion.a
                  href="mailto:7atemtelli@gmail.com"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground transition-all hover:border-primary hover:text-primary"
                  whileHover={{ scale: 1.02 }}
                  data-hover
                >
                  7atemtelli@gmail.com
                </motion.a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
