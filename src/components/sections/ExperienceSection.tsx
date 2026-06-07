'use client';

import { motion } from 'framer-motion';
import { GitBranch, GitCommit, GitMerge } from 'lucide-react';

interface Experience {
  year: string;
  title: string;
  company: string;
  description: string;
  tech: string[];
  type: 'commit' | 'merge';
}

const experiences: Experience[] = [
  {
    year: '2026',
    title: 'Senior Software Engineer',
    company: 'Tech Corporation',
    description: 'feat: Built scalable microservices platform handling 10M+ requests/day. Implemented event-driven architecture with Kafka. Led team of 5 developers.',
    tech: ['Java', 'Spring Boot', 'Kubernetes', 'Kafka', 'GCP'],
    type: 'commit',
  },
  {
    year: '2025',
    title: 'Software Engineer',
    company: 'Cloud Solutions Inc',
    description: 'feat: Designed and deployed Kubernetes-based infrastructure. Implemented CI/CD pipelines reducing deployment time by 70%. Optimized database queries.',
    tech: ['Python', 'Docker', 'Kubernetes', 'Jenkins', 'PostgreSQL'],
    type: 'commit',
  },
  {
    year: '2024',
    title: 'Backend Developer',
    company: 'StartupTech',
    description: 'feat: Developed distributed systems with high availability. Implemented caching strategies improving response time by 50%. Built REST APIs.',
    tech: ['Java', 'Spring Boot', 'Redis', 'MySQL', 'Docker'],
    type: 'commit',
  },
  {
    year: '2023',
    title: 'Junior Developer',
    company: 'Software House',
    description: 'feat: Contributed to microservices architecture. Learned system design patterns. Implemented automated testing and monitoring.',
    tech: ['Java', 'Maven', 'Git', 'Jenkins'],
    type: 'commit',
  },
];

export default function ExperienceSection() {
  return (
    <section className="flex min-h-[calc(100vh-120px)] flex-col bg-[var(--vscode-editor)]">
      {/* Breadcrumb */}
      <div className="flex h-8 shrink-0 items-center border-b border-[var(--vscode-border)] px-4">
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">src / career /</span>
        <span className="mono-ui text-[12px] font-medium text-[var(--vscode-text)]">Experience.json</span>
      </div>
      <div className="flex-1 overflow-auto px-4 py-6 sm:px-8">
      <div className="section-wrap">
        <div className="section-intro">
          <span className="eyebrow">Experience</span>
          <h2 className="text-[28px] font-bold tracking-tight text-white" style={{ fontFamily: "'Inter', sans-serif" }}>Career Timeline</h2>
          <p className="mt-1 text-[13px] leading-6 text-[var(--vscode-text-muted)]">A delivery record shaped by systems thinking.</p>
        </div>

        {/* Git Log Style Timeline */}
        <div className="editor-surface overflow-hidden rounded-[6px]">
          <div className="flex items-center gap-2 mb-6">
            <GitBranch size={20} className="text-[#4ec9b0]" />
            <span className="font-mono text-[#cccccc]">git log --all --oneline</span>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 pb-6 border-l-2 border-[#3e3e42] last:border-l-0 last:pb-0"
              >
                {/* Commit Dot */}
                <div className="absolute left-0 -translate-x-[9px] top-0">
                  <div className="w-4 h-4 rounded-full bg-[#4ec9b0] border-2 border-[#1e1e1e]" />
                </div>

                <div className="card-surface rounded-[6px] border border-[var(--vscode-border)] p-5 transition-colors hover:border-[var(--vscode-accent)]/50">
                  {/* Commit Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <GitCommit size={16} className="text-[#dcdcaa]" />
                      <span className="text-[#dcdcaa] font-mono text-xs">
                        {Math.random().toString(36).substr(2, 7)}
                      </span>
                      <span className="text-[#858585] text-xs">({exp.year})</span>
                    </div>
                    <span className="text-xs text-[#858585] font-mono">
                      {new Date().toLocaleDateString()}
                    </span>
                  </div>

                  {/* Position */}
                  <h3 className="text-lg font-mono text-[#569cd6] mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-[#4ec9b0] mb-3">{exp.company}</p>

                  {/* Description */}
                  <p className="text-[#cccccc] text-sm mb-4 font-mono">
                    {exp.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-[#1e1e1e] text-[#9cdcfe] text-xs rounded font-mono border border-[#3e3e42]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Git Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="card-surface mt-6 rounded-[6px] border border-[var(--vscode-border)] p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <GitMerge size={16} className="text-[#4ec9b0]" />
              <span className="font-mono text-sm text-[#cccccc]">Career Stats</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-2xl font-bold text-[#4ec9b0]">5+</div>
                <div className="text-xs text-[#858585]">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#569cd6]">50+</div>
                <div className="text-xs text-[#858585]">Projects Delivered</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#dcdcaa]">15+</div>
                <div className="text-xs text-[#858585]">Technologies</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#ce9178]">100K+</div>
                <div className="text-xs text-[#858585]">Lines of Code</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  );
}
