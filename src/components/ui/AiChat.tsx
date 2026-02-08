"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Loader2, ArrowRight } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const sectionKeys: Record<string, string> = {
  about: "section_about",
  skills: "section_skills",
  projects: "section_projects",
  contact: "section_contact",
};

function parseMessage(content: string): { text: string; sectionId: string | null } {
  const match = content.match(/\[\[section:(\w+)\]\]/);
  if (match) {
    return {
      text: content.replace(/\s*\[\[section:\w+\]\]\s*/g, "").trim(),
      sectionId: match[1],
    };
  }
  return { text: content, sectionId: null };
}

const bubbleKeys = [
  "bubble_ask",
  "bubble_help",
  "bubble_question",
] as const;

export default function AiChat() {
  const t = useTranslations("chat");
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [bubbleIndex, setBubbleIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) return;

    let timeout: NodeJS.Timeout;

    const cycle = (visible: boolean, index: number) => {
      if (visible) {
        setShowBubble(true);
        setBubbleIndex(index);
        timeout = setTimeout(() => cycle(false, index), 3000);
      } else {
        setShowBubble(false);
        timeout = setTimeout(
          () => cycle(true, (index + 1) % bubbleKeys.length),
          50000
        );
      }
    };

    cycle(true, bubbleIndex);

    return () => clearTimeout(timeout);
  }, [isOpen]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      setIsOpen(false);
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: "user", content: trimmed };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages, locale }),
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: t("error_response"),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: t("error_connection"),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Tooltip Bubble */}
      <AnimatePresence>
        {showBubble && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="fixed bottom-10 right-22 z-50 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-lg"
          >
            {t(bubbleKeys[bubbleIndex])}
            <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 border-r border-b border-border bg-card" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Robot Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/30"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={
          isOpen
            ? {}
            : {
                y: [0, -6, 0],
              }
        }
        transition={
          isOpen
            ? { type: "spring", stiffness: 300 }
            : {
                y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              }
        }
        aria-label="Chat with AI assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="bot"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Bot size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 flex h-[480px] w-[360px] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl shadow-black/20"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-border bg-card/80 px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  {t("header_title")}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {t("header_subtitle")}
                </p>
              </div>
              <div className="ml-auto flex h-2.5 w-2.5 rounded-full bg-green-500 shadow-sm shadow-green-500/50" />
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {messages.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Bot size={28} className="text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    {t("welcome")}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t("welcome_sub")}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {[
                      t("prompt_skills"),
                      t("prompt_experience"),
                      t("prompt_tech"),
                    ].map((q) => (
                      <button
                        key={q}
                        onClick={() => {
                          setInput(q);
                          setTimeout(() => {
                            const fakeMsg: Message = {
                              role: "user",
                              content: q,
                            };
                            setMessages([fakeMsg]);
                            setIsLoading(true);
                            fetch("/api/chat", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ messages: [fakeMsg], locale }),
                            })
                              .then((r) => r.json())
                              .then((data) => {
                                if (data.reply) {
                                  setMessages((prev) => [
                                    ...prev,
                                    { role: "assistant", content: data.reply },
                                  ]);
                                }
                              })
                              .catch(() => {
                                setMessages((prev) => [
                                  ...prev,
                                  {
                                    role: "assistant",
                                    content: t("error_quick"),
                                  },
                                ]);
                              })
                              .finally(() => {
                                setIsLoading(false);
                                setInput("");
                              });
                          }, 0);
                        }}
                        className="rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div className="max-w-[85%]">
                      <div
                        className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "rounded-br-md bg-primary text-primary-foreground"
                            : "rounded-bl-md bg-muted text-foreground"
                        }`}
                      >
                        {msg.role === "assistant"
                          ? parseMessage(msg.content).text
                          : msg.content}
                      </div>
                      {msg.role === "assistant" &&
                        parseMessage(msg.content).sectionId && (
                          <motion.button
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            onClick={() =>
                              scrollToSection(
                                parseMessage(msg.content).sectionId!
                              )
                            }
                            className="mt-1.5 flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                          >
                            <ArrowRight size={12} />
                            {t("view")}{" "}
                            {sectionKeys[parseMessage(msg.content).sectionId!]
                              ? t(sectionKeys[parseMessage(msg.content).sectionId!])
                              : "Section"}
                          </motion.button>
                        )}
                    </div>
                  </motion.div>
                ))}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center gap-2 rounded-2xl rounded-bl-md bg-muted px-4 py-3">
                      <Loader2 size={14} className="animate-spin text-primary" />
                      <span className="text-xs text-muted-foreground">
                        {t("thinking")}
                      </span>
                    </div>
                  </motion.div>
                )}
              </div>

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-border bg-card/80 p-3">
              <div className="flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-1">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t("input_placeholder")}
                  className="flex-1 bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  disabled={isLoading}
                />
                <motion.button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground disabled:opacity-40"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send size={14} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
