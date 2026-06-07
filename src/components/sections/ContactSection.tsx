"use client";

import { motion } from "framer-motion";
import { Mail, Send, Terminal, User } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [cursorVisible, setCursorVisible] = useState(true);

  // Blinking cursor effect
  useState(() => {
    const interval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  });

  const socialLinks = [
    { name: "GitHub", url: "https://github.com", icon: "💻" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "💼" },
    { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
  ];

  return (
    <section className="min-h-screen py-20 px-4 bg-[#1e1e1e] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      ></motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-lg">
            Let&apos;s build something amazing together
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Terminal Window */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#1e1e1e] rounded-lg overflow-hidden border border-gray-700 shadow-2xl"
          >
            {/* Terminal Header */}
            <div className="bg-[#323233] px-4 py-3 flex items-center justify-between border-b border-gray-700">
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
            <div className="p-6 font-mono text-sm">
              <div className="space-y-2">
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
              <div className="mt-8 space-y-3">
                <div className="text-gray-500 text-xs">// Social Links</div>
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
                    className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors"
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
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-8 border border-gray-700"
          >
            <form className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2">
                  <User className="w-4 h-4" />
                  <span>Name</span>
                </label>
                <motion.input
                  type="text"
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 bg-[#1e1e1e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </label>
                <motion.input
                  type="email"
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 bg-[#1e1e1e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-300 mb-2">
                  <Terminal className="w-4 h-4" />
                  <span>Message</span>
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  rows={5}
                  className="w-full px-4 py-3 bg-[#1e1e1e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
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
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white shadow-lg flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
