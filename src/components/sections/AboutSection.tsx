'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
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
    <section className="min-h-screen px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* File Tab */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[#569cd6]">📄</span>
          <h2 className="text-2xl font-mono text-[#4ec9b0]">About.tsx</h2>
        </div>

        {/* Code Editor */}
        <div className="bg-[#1e1e1e] rounded-lg border border-[#3e3e42] overflow-hidden">
          <div className="p-8 font-mono text-sm overflow-x-auto">
            <div className="flex gap-8">
              {/* Line Numbers */}
              <div className="text-[#858585] select-none text-right">
                {codeContent.split('\n').map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              {/* Code */}
              <div className="flex-1">
                <pre
                  className="text-[#d4d4d4]"
                  dangerouslySetInnerHTML={{
                    __html: highlightSyntax(codeContent),
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { icon: '🎯', title: 'Expertise', desc: 'Backend Engineering with focus on distributed systems and cloud-native applications', gradient: 'from-[#4ec9b0] to-[#007acc]' },
            { icon: '💻', title: 'Tech Stack', desc: 'Java, Python, Spring Boot, Microservices, Docker, Kubernetes, GCP', gradient: 'from-[#569cd6] to-[#c586c0]' },
            { icon: '🚀', title: 'Passion', desc: 'Building scalable, reliable systems that solve real-world problems', gradient: 'from-[#dcdcaa] to-[#ce9178]' },
          ].map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 122, 204, 0.2)' }}
              className="bg-gradient-to-br from-[#2d2d2d] to-[#1e1e1e] border border-[#3e3e42] rounded-lg p-6 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{
                backgroundImage: `linear-gradient(135deg, ${card.gradient.split(' ')[0].replace('from-', '')}, ${card.gradient.split(' ')[1].replace('to-', '')})`
              }} />
              <div className="relative z-10">
                <motion.div 
                  className="text-4xl mb-3"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  {card.icon}
                </motion.div>
                <h3 className={`font-mono text-lg mb-2 bg-gradient-to-r ${card.gradient} bg-clip-text text-transparent font-bold`}>
                  {card.title}
                </h3>
                <p className="text-[#cccccc] text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
