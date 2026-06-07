"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Star } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    stars: 128,
    branch: "main",
    link: "https://github.com",
  },
  {
    id: 2,
    title: "AI-Powered Chat Application",
    description: "Real-time chat application with AI-powered message suggestions and sentiment analysis.",
    tech: ["Next.js", "OpenAI", "Socket.io", "PostgreSQL"],
    stars: 95,
    branch: "feature/ai-chat",
    link: "https://github.com",
  },
  {
    id: 3,
    title: "Task Management System",
    description: "Collaborative project management tool with Kanban boards, time tracking, and team analytics.",
    tech: ["TypeScript", "React", "Firebase", "Tailwind"],
    stars: 203,
    branch: "release/v2",
    link: "https://github.com",
  },
  {
    id: 4,
    title: "DevOps Dashboard",
    description: "Monitoring dashboard for CI/CD pipelines with real-time deployment tracking and alerts.",
    tech: ["Vue.js", "Python", "Docker", "Kubernetes"],
    stars: 156,
    branch: "ops/dashboard",
    link: "https://github.com",
  },
  {
    id: 5,
    title: "Weather Forecast App",
    description: "Beautiful weather application with location-based forecasts, historical data, and interactive maps.",
    tech: ["React Native", "Redux", "OpenWeather API"],
    stars: 89,
    branch: "mobile/app",
    link: "https://github.com",
  },
  {
    id: 6,
    title: "Code Snippet Manager",
    description: "VS Code extension for managing and sharing code snippets with syntax highlighting and search.",
    tech: ["TypeScript", "VS Code API", "SQLite"],
    stars: 312,
    branch: "ext/snippets",
    link: "https://github.com",
  },
];

export default function ProjectsSection() {
  return (
    <section className="flex min-h-[calc(100vh-120px)] flex-col bg-[var(--vscode-editor)]">
      {/* Breadcrumb */}
      <div className="flex h-8 shrink-0 items-center gap-1 border-b border-[var(--vscode-border)] px-4">
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">src / projects /</span>
        <span className="mono-ui text-[12px] font-medium text-[var(--vscode-text)]">projects.yaml</span>
      </div>

      <div className="flex-1 overflow-auto px-4 py-6 sm:px-8 sm:py-8">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <div className="mono-ui mb-1 text-[10px] uppercase tracking-widest text-[var(--vscode-text-muted)]">// featured repositories</div>
          <h2 className="text-[28px] font-bold tracking-tight text-white" style={{ fontFamily: "'Inter', sans-serif" }}>Projects</h2>
          <p className="mt-2 text-[14px] leading-6 text-[var(--vscode-text-muted)]">Backend systems, full-stack apps, and dev tooling — all production-minded.</p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="relative group h-full"
            >
              <div className="relative flex h-full flex-col overflow-hidden rounded-[6px] border border-[var(--vscode-border)] bg-[var(--vscode-sidebar)] p-5 hover:border-[var(--vscode-accent)]/50 transition-colors">
                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></motion.div>

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="mono-ui text-[11px] uppercase tracking-widest text-[var(--vscode-text-muted)]">Repository</span>
                    <span className="mono-ui rounded-full border border-[var(--vscode-border)] px-2 py-0.5 text-[10px] text-[var(--vscode-text-muted)]">0{project.id}</span>
                  </div>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="pr-4 text-[16px] font-semibold leading-snug text-white transition-colors group-hover:text-[#4fc1ff]" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {project.title}
                    </h3>
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                      whileHover={{ scale: 1.2, rotate: 15 }}
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                  </div>

                  {/* Description */}
                  <p className="mb-4 flex-grow text-[13px] leading-6 text-[var(--vscode-text-muted)]">
                    {project.description}
                  </p>

                  <div className="mb-5 flex items-center gap-3 text-xs text-gray-500 mono-ui">
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/8 px-2 py-1">
                      <GitBranch className="h-3.5 w-3.5" />
                      {project.branch}
                    </span>
                    <span className="rounded-full border border-white/8 px-2 py-1">clean architecture</span>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + techIndex * 0.05 }}
                        viewport={{ once: true }}
                        className="mono-ui rounded-[4px] border border-[var(--vscode-border)] bg-[var(--vscode-hover)] px-2 py-0.5 text-[11px] text-[var(--vscode-text-muted)]"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Stars */}
                  <div className="mt-auto flex items-center justify-between border-t border-white/8 pt-4 text-yellow-400">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 fill-yellow-400" />
                      <span className="text-sm font-semibold">{project.stars}</span>
                    </div>
                    <span className="mono-ui text-xs uppercase tracking-[0.22em] text-gray-500">production-minded</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <motion.button
            className="rounded-[4px] border border-[var(--vscode-accent)] bg-[var(--vscode-accent)]/10 px-6 py-2 text-[13px] font-semibold text-[var(--vscode-accent)] hover:bg-[var(--vscode-accent)] hover:text-white transition-colors"
            whileTap={{ scale: 0.97 }}
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
