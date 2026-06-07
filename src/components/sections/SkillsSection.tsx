'use client';

import { motion } from 'framer-motion';
import { ChevronRight, ChevronDown, Folder, FolderOpen } from 'lucide-react';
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

  const toggleCategory = (categoryName: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((name) => name !== categoryName)
        : [...prev, categoryName]
    );
  };

  return (
    <section className="min-h-screen px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* File Tab */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[#569cd6]">☕</span>
          <h2 className="text-2xl font-mono text-[#4ec9b0]">Skills.java</h2>
        </div>

        {/* Skills Explorer */}
        <div className="bg-[#1e1e1e] rounded-lg border border-[#3e3e42] overflow-hidden">
          <div className="p-8">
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
                    className="w-full flex items-center gap-2 py-2 px-3 hover:bg-[#2a2d2e] rounded group transition-all duration-200"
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
                          <div className="flex-1 h-2 bg-[#2d2d2d] rounded-full overflow-hidden border border-[#3e3e42]">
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { label: 'Languages', value: '5+', color: 'from-[#4ec9b0] to-[#007acc]' },
            { label: 'Frameworks', value: '10+', color: 'from-[#569cd6] to-[#c586c0]' },
            { label: 'Cloud Platforms', value: '3', color: 'from-[#dcdcaa] to-[#ce9178]' },
            { label: 'Years Experience', value: '5+', color: 'from-[#c586c0] to-[#569cd6]' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-[#2d2d2d] to-[#1e1e1e] border border-[#3e3e42] rounded-lg p-4 text-center relative overflow-hidden group cursor-default"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{
                backgroundImage: `linear-gradient(135deg, ${stat.color.split(' ')[0].replace('from-', '')}, ${stat.color.split(' ')[1].replace('to-', '')})`
              }} />
              <motion.div 
                className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                whileHover={{ scale: 1.1 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm text-[#858585] mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
