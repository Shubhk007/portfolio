'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  const cards = [
    { icon: '01', title: 'Expertise', desc: 'Backend engineering with distributed systems, APIs, observability, and reliable service design.', accent: '#4ec9b0' },
    { icon: '02', title: 'Tech Stack', desc: 'Java, Python, Spring Boot, Docker, Kubernetes, Kafka, PostgreSQL, and cloud platforms.', accent: '#569cd6' },
    { icon: '03', title: 'Approach', desc: 'Thoughtful architecture, strong delivery discipline, and interfaces that feel polished rather than improvised.', accent: '#ce9178' },
  ];

  const codeContent = `const developer = {
    name: "Shubham Khare",
    role: "Software Engineer",
    experience: "Backend Engineering",
    location: "India",
    
    focus: [
        "Distributed Systems",
        "Cloud Native Applications",
        "Microservices",
        "System Design"
    ],
    
    currentlyLearning: [
        "Advanced Kubernetes Patterns",
        "Event-Driven Architecture",
        "Observability & Monitoring"
    ],
    
    interests: [
        "Scalable Architecture",
        "Performance Optimization",
        "DevOps Automation",
        "Open Source"
    ],
    
    getGreeting: () => {
        return "Let's build something amazing together!";
    }
};

export default developer;`;

  const highlightSyntax = (code: string) => {
    return code
      .replace(/(const|export|default|return)/g, '<span class="text-[#c586c0]">$1</span>')
      .replace(/(developer|getGreeting)/g, '<span class="text-[#4ec9b0]">$1</span>')
      .replace(/(".*?")/g, '<span class="text-[#ce9178]">$1</span>')
      .replace(/(name|role|experience|location|focus|currentlyLearning|interests):/g, '<span class="text-[#9cdcfe]">$1</span>:')
      .replace(/(=>)/g, '<span class="text-[#569cd6]">$1</span>');
  };

  return (
    <section className="flex min-h-[calc(100vh-120px)] flex-col bg-[var(--vscode-editor)]">
      {/* Breadcrumb */}
      <div className="flex h-8 shrink-0 items-center gap-1 border-b border-[var(--vscode-border)] px-4">
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">src / profile /</span>
        <span className="mono-ui text-[12px] font-medium text-[var(--vscode-text)]">about.ts</span>
      </div>

      {/* Editor area */}
      <div className="flex-1 overflow-auto px-4 py-6 sm:px-8">
        <div className="section-wrap">
          {/* Code block */}
          <div className="overflow-hidden rounded-[6px] border border-[var(--vscode-border)]">
            <div className="flex items-center gap-2 border-b border-[var(--vscode-border)] bg-[var(--vscode-tabs)] px-3 py-1">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="#007acc"><path d="M14.5 2H7.71l-.85-.85L6.51 1h-5l-.5.5v11l.5.5H7v-1H1.99V6h4.49l.35-.15.86-.86H14v1.5l-.001 4.5H13v1h1.5l.5-.5v-9l-.5-.5z"/></svg>
              <span className="mono-ui text-[12px] text-[var(--vscode-text)]">about.ts</span>
            </div>
            <div className="flex overflow-auto">
              {/* Line numbers */}
              <div className="select-none bg-[var(--vscode-editor)] px-3 py-4 text-right">
                {codeContent.split('\n').map((_, i) => (
                  <div key={i} className="mono-ui h-5 text-[12px] leading-5 text-[#495162]">{i + 1}</div>
                ))}
              </div>
              {/* Code */}
              <div className="flex-1 overflow-x-auto px-3 py-4">
                <pre
                  className="mono-ui text-[13px] leading-5 text-[#d4d4d4]"
                  dangerouslySetInnerHTML={{ __html: highlightSyntax(codeContent) }}
                />
              </div>
            </div>
          </div>

          {/* Info cards */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}
                className="card-surface group relative overflow-hidden rounded-[6px] border border-[var(--vscode-border)] p-5"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `linear-gradient(135deg, ${card.accent}20, transparent 55%)` }} />
                <div className="relative z-10">
                  <div className="mono-ui mb-3 text-[11px] uppercase tracking-widest" style={{ color: card.accent }}>{card.icon}</div>
                  <h3 className="mb-2 text-[15px] font-semibold text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {card.title}
                  </h3>
                  <p className="text-[13px] leading-6 text-[var(--vscode-text-muted)]">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
