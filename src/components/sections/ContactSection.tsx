"use client";

import { motion } from "framer-motion";
import { Mail, Send, Terminal, User } from "lucide-react";
import { useEffect, useState } from "react";

export default function ContactSection() {
  const [cursorVisible, setCursorVisible] = useState(true);

  // Blinking cursor effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    { name: "GitHub", url: "https://github.com", icon: "💻" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "💼" },
    { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
  ];

  return (
    <section className="flex min-h-[calc(100vh-120px)] flex-col bg-[var(--vscode-editor)]">
      {/* Breadcrumb */}
      <div className="flex h-8 shrink-0 items-center border-b border-[var(--vscode-border)] px-4">
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">src / contact /</span>
        <span className="mono-ui text-[12px] font-medium text-[var(--vscode-text)]">Contact.sh</span>
      </div>
      <div className="flex-1 overflow-auto px-4 py-6 sm:px-8">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <div className="mono-ui mb-1 text-[10px] uppercase tracking-widest text-[var(--vscode-text-muted)]">// get in touch</div>
          <h2 className="text-[28px] font-bold tracking-tight text-white" style={{ fontFamily: "'Inter', sans-serif" }}>Let&apos;s work together</h2>
          <p className="mt-1 text-[13px] leading-6 text-[var(--vscode-text-muted)]">Open to opportunities, collaborations, and interesting systems.</p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Terminal Window */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="editor-surface overflow-hidden rounded-[6px]"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-white/8 bg-[#272b33] px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">terminal</span>
              </div>
            </div>

            {/* Terminal Content */}
            <div className="p-5 font-mono text-sm sm:p-6">
              <div className="space-y-2 mono-ui">
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span className="text-gray-400">Connected</span>
                </div>
                <div className="text-blue-400">
                  <span>$ </span>
                  <span>whoami</span>
                </div>
                <div className="text-gray-300 pl-4">Shubham Khare</div>
                <div className="text-blue-400">
                  <span>$ </span>
                  <span>cat contact.info</span>
                </div>
                <div className="text-gray-300 pl-4 space-y-1">
                  <div>📧 Email: contact@shubhamkhare.dev</div>
                  <div>📍 Location: Remote</div>
                  <div>⏰ Timezone: IST (GMT+5:30)</div>
                  <div>💼 Status: Open to opportunities</div>
                </div>
                <div className="text-blue-400 flex items-center">
                  <span>$ </span>
                  <span className={cursorVisible ? "opacity-100" : "opacity-0"}>
                    _
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 space-y-3 border-t border-white/8 pt-6">
                <div className="mono-ui text-gray-500 text-xs">// Social Links</div>
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    className="mono-ui flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.03] px-3 py-3 text-gray-400 transition-colors hover:text-blue-300"
                  >
                    <span className="text-xl">{link.icon}</span>
                    <span>{link.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card-surface rounded-[6px] p-5 sm:p-8"
          >
            <form className="space-y-6">
              <div className="mono-ui text-xs uppercase tracking-[0.24em] text-gray-500">send-message.ts</div>
              <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mono-ui flex items-center gap-2 text-gray-300 mb-2 text-xs uppercase tracking-[0.18em]">
                  <User className="w-4 h-4" />
                  <span>Name</span>
                </label>
                <motion.input
                  type="text"
                  whileFocus={{ scale: 1.02 }}
                className="w-full rounded-[4px] border border-[var(--vscode-border)] bg-[var(--vscode-hover)] px-3 py-2 text-[13px] text-[var(--vscode-text)] placeholder-[var(--vscode-text-muted)] focus:border-[var(--vscode-accent)] focus:outline-none transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="mono-ui flex items-center gap-2 text-gray-300 mb-2 text-xs uppercase tracking-[0.18em]">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </label>
                <motion.input
                  type="email"
                  whileFocus={{ scale: 1.02 }}
                className="w-full rounded-[4px] border border-[var(--vscode-border)] bg-[var(--vscode-hover)] px-3 py-2 text-[13px] text-[var(--vscode-text)] placeholder-[var(--vscode-text-muted)] focus:border-[var(--vscode-accent)] focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              </div>

              <div>
                <label className="mono-ui flex items-center gap-2 text-gray-300 mb-2 text-xs uppercase tracking-[0.18em]">
                  <Terminal className="w-4 h-4" />
                  <span>Message</span>
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  rows={5}
                className="w-full resize-none rounded-[4px] border border-[var(--vscode-border)] bg-[var(--vscode-hover)] px-3 py-2 text-[13px] text-[var(--vscode-text)] placeholder-[var(--vscode-text-muted)] focus:border-[var(--vscode-accent)] focus:outline-none transition-colors"
                  placeholder="Your message..."
                ></motion.textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(59, 130, 246, 0.6)",
                }}
                whileTap={{ scale: 0.95 }}
                className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[var(--vscode-accent)] px-6 py-2 text-[13px] font-semibold text-white hover:opacity-90"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  );
}
