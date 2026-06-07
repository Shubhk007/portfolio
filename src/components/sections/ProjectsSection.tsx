"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    stars: 128,
    link: "https://github.com",
  },
  {
    id: 2,
    title: "AI-Powered Chat Application",
    description: "Real-time chat application with AI-powered message suggestions and sentiment analysis.",
    tech: ["Next.js", "OpenAI", "Socket.io", "PostgreSQL"],
    stars: 95,
    link: "https://github.com",
  },
  {
    id: 3,
    title: "Task Management System",
    description: "Collaborative project management tool with Kanban boards, time tracking, and team analytics.",
    tech: ["TypeScript", "React", "Firebase", "Tailwind"],
    stars: 203,
    link: "https://github.com",
  },
  {
    id: 4,
    title: "DevOps Dashboard",
    description: "Monitoring dashboard for CI/CD pipelines with real-time deployment tracking and alerts.",
    tech: ["Vue.js", "Python", "Docker", "Kubernetes"],
    stars: 156,
    link: "https://github.com",
  },
  {
    id: 5,
    title: "Weather Forecast App",
    description: "Beautiful weather application with location-based forecasts, historical data, and interactive maps.",
    tech: ["React Native", "Redux", "OpenWeather API"],
    stars: 89,
    link: "https://github.com",
  },
  {
    id: 6,
    title: "Code Snippet Manager",
    description: "VS Code extension for managing and sharing code snippets with syntax highlighting and search.",
    tech: ["TypeScript", "VS Code API", "SQLite"],
    stars: 312,
    link: "https://github.com",
  },
];

export default function ProjectsSection() {
  return (
    <section className="min-h-screen py-20 px-4 bg-[#1e1e1e] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg">
            Some of my recent work and open-source contributions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-6 border border-gray-700 h-full flex flex-col relative overflow-hidden">
                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></motion.div>

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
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
                  <p className="text-gray-400 mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + techIndex * 0.05 }}
                        viewport={{ once: true }}
                        className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full text-sm text-blue-300 border border-blue-500/30"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Star className="w-4 h-4 fill-yellow-400" />
                    <span className="text-sm font-semibold">{project.stars}</span>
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
          className="text-center mt-12"
        >
          <motion.button
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white shadow-lg"
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
