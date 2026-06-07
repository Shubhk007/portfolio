'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Folder, FolderOpen } from 'lucide-react';
import { useState } from 'react';

interface SkillCategory {
  name: string;
  icon: string;
  skills: { name: string; level: number }[];
}

const skillsData: SkillCategory[] = [
  {
    name: 'Backend',
    icon: '📂',
    skills: [
      { name: 'Java', level: 95 },
      { name: 'Spring Boot', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'Microservices', level: 90 },
      { name: 'REST APIs', level: 95 },
    ],
  },
  {
    name: 'Cloud & DevOps',
    icon: '☁️',
    skills: [
      { name: 'Docker', level: 90 },
      { name: 'Kubernetes', level: 85 },
      { name: 'GCP', level: 80 },
      { name: 'Jenkins', level: 85 },
      { name: 'CI/CD', level: 90 },
    ],
  },
  {
    name: 'Databases',
    icon: '🗄️',
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'Redis', level: 85 },
      { name: 'MySQL', level: 90 },
    ],
  },
  {
    name: 'System Design',
    icon: '🏗️',
    skills: [
      { name: 'Distributed Systems', level: 85 },
      { name: 'Event-Driven Architecture', level: 80 },
      { name: 'Load Balancing', level: 85 },
      { name: 'Caching Strategies', level: 90 },
    ],
  },
  {
    name: 'Tools & Others',
    icon: '🛠️',
    skills: [
      { name: 'Git', level: 95 },
      { name: 'Kafka', level: 80 },
      { name: 'RabbitMQ', level: 75 },
      { name: 'Grafana', level: 70 },
      { name: 'Prometheus', level: 70 },
    ],
  },
];

export default function SkillsSection() {
  const [openCategories, setOpenCategories] = useState<string[]>(['Backend', 'Cloud & DevOps']);
  const stats = [
    { label: 'Languages', value: '5+', accent: '#4ec9b0' },
    { label: 'Frameworks', value: '10+', accent: '#569cd6' },
    { label: 'Cloud Platforms', value: '3', accent: '#ce9178' },
    { label: 'Years Experience', value: '5+', accent: '#c586c0' },
  ];

  const toggleCategory = (categoryName: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((name) => name !== categoryName)
        : [...prev, categoryName]
    );
  };

  return (
    <section className="flex min-h-[calc(100vh-120px)] flex-col bg-[var(--vscode-editor)]">
      {/* Breadcrumb */}
      <div className="flex h-8 shrink-0 items-center border-b border-[var(--vscode-border)] px-4">
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">src / skills /</span>
        <span className="mono-ui text-[12px] font-medium text-[var(--vscode-text)]">Skills.java</span>
      </div>
      <div className="flex-1 overflow-auto px-4 py-6 sm:px-8">
      <div className="section-wrap">
        <div className="section-intro">
          <span className="eyebrow">Capabilities</span>
          <h2 className="text-[28px] font-bold tracking-tight text-white" style={{ fontFamily: "'Inter', sans-serif" }}>Skills</h2>
          <p className="mt-1 text-[13px] leading-6 text-[var(--vscode-text-muted)]">Depth where it matters, breadth where it helps.</p>
        </div>

        {/* Skills Explorer */}
        <div className="editor-surface overflow-hidden rounded-[6px]">
          <div className="p-5 sm:p-8">
            <div className="mb-6">
              <span className="text-[#6a9955]">// My technical skill set</span>
            </div>

            {skillsData.map((category) => {
              const isOpen = openCategories.includes(category.name);
              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-4"
                >
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(category.name)}
                    className="flex w-full items-center gap-2 rounded-xl border border-transparent px-3 py-3 transition-all duration-200 hover:border-white/8 hover:bg-white/[0.04]"
                  >
                    <motion.div
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight size={16} className="text-[#cccccc]" />
                    </motion.div>
                    {isOpen ? (
                      <FolderOpen size={16} className="text-[#dcdcaa] group-hover:text-[#4ec9b0] transition-colors" />
                    ) : (
                      <Folder size={16} className="text-[#dcdcaa] group-hover:text-[#4ec9b0] transition-colors" />
                    )}
                    <span className="font-mono text-[#cccccc] group-hover:text-white transition-colors">{category.name}</span>
                    <span className="ml-auto text-xs text-[#858585]">{category.skills.length} items</span>
                  </button>

                  {/* Skills List */}
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="ml-6 mt-2 space-y-3"
                    >
                      {category.skills.map((skill, idx) => (
                        <motion.div
                          key={skill.name}
                          initial={{ x: -10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-3 group/skill"
                        >
                          <span className="font-mono text-sm text-[#9cdcfe] w-40 group-hover/skill:text-[#4ec9b0] transition-colors">
                            {skill.name}
                          </span>
                          <div className="h-2 flex-1 overflow-hidden rounded-full border border-[#3e3e42] bg-[#2d2d2d]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 1, delay: idx * 0.05 + 0.2, ease: "easeOut" }}
                              className="h-full rounded-full relative overflow-hidden"
                              style={{
                                background: `linear-gradient(90deg, #007acc, #4ec9b0)`,
                              }}
                            >
                              <motion.div
                                className="absolute inset-0"
                                animate={{
                                  x: ['-100%', '100%'],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                                style={{
                                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                                }}
                              />
                            </motion.div>
                          </div>
                          <span className="text-xs text-[#858585] w-12 text-right font-mono font-bold">
                            {skill.level}%
                          </span>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative cursor-default overflow-hidden rounded-[6px] border border-[var(--vscode-border)] bg-[var(--vscode-sidebar)] p-4 text-center"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `linear-gradient(135deg, ${stat.accent}24, transparent 60%)` }} />
              <motion.div 
                className="text-3xl font-bold text-white"
                whileHover={{ scale: 1.1 }}
                style={{ color: stat.accent }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm text-[#858585] mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
