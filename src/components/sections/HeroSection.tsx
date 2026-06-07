"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const javaCode = [
  { tokens: [{ t: 'keyword', v: 'public' }, { t: 'w', v: ' ' }, { t: 'keyword', v: 'class' }, { t: 'w', v: ' ' }, { t: 'class', v: 'Developer' }, { t: 'w', v: ' ' }, { t: 'brace', v: '{' }] },
  { tokens: [] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'comment', v: '// ═══ Identity ════════════════════════════' }] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'keyword', v: 'private' }, { t: 'w', v: ' ' }, { t: 'type', v: 'String' }, { t: 'w', v: ' ' }, { t: 'var', v: 'name' }, { t: 'op', v: ' = ' }, { t: 'string', v: '"Shubham Khare"' }, { t: 'p', v: ';' }] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'keyword', v: 'private' }, { t: 'w', v: ' ' }, { t: 'type', v: 'String' }, { t: 'w', v: ' ' }, { t: 'var', v: 'role' }, { t: 'op', v: ' = ' }, { t: 'string', v: '"Senior Software Engineer"' }, { t: 'p', v: ';' }] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'keyword', v: 'private' }, { t: 'w', v: ' ' }, { t: 'type', v: 'String' }, { t: 'w', v: ' ' }, { t: 'var', v: 'location' }, { t: 'op', v: ' = ' }, { t: 'string', v: '"India"' }, { t: 'p', v: ';' }] },
  { tokens: [] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'comment', v: '// ═══ Tech Stack ══════════════════════════' }] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'keyword', v: 'private' }, { t: 'w', v: ' ' }, { t: 'type', v: 'List' }, { t: 'op', v: '<' }, { t: 'type', v: 'String' }, { t: 'op', v: '>' }, { t: 'w', v: ' ' }, { t: 'var', v: 'stack' }, { t: 'op', v: ' = ' }, { t: 'method', v: 'List' }, { t: 'p', v: '.of(' }] },
  { tokens: [{ t: 'w', v: '      ' }, { t: 'string', v: '"Java"' }, { t: 'op', v: ', ' }, { t: 'string', v: '"Spring Boot"' }, { t: 'op', v: ', ' }, { t: 'string', v: '"Kubernetes"' }, { t: 'op', v: ',' }] },
  { tokens: [{ t: 'w', v: '      ' }, { t: 'string', v: '"Kafka"' }, { t: 'op', v: ', ' }, { t: 'string', v: '"PostgreSQL"' }, { t: 'op', v: ', ' }, { t: 'string', v: '"GCP"' }] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'p', v: ');' }] },
  { tokens: [] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'comment', v: '// ═══ Mission ═════════════════════════════' }] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'keyword', v: 'public' }, { t: 'w', v: ' ' }, { t: 'type', v: 'String' }, { t: 'w', v: ' ' }, { t: 'method', v: 'getMission' }, { t: 'p', v: '() {' }] },
  { tokens: [{ t: 'w', v: '    ' }, { t: 'keyword', v: 'return' }, { t: 'w', v: ' ' }, { t: 'string', v: '"Build systems that scale,"' }] },
  { tokens: [{ t: 'w', v: '           ' }, { t: 'string', v: '"ship fast, never break at 3am."' }, { t: 'p', v: ';' }] },
  { tokens: [{ t: 'w', v: '  ' }, { t: 'p', v: '}' }] },
  { tokens: [{ t: 'p', v: '}' }] },
];

const COLOR: Record<string, string> = {
  keyword: '#569cd6',
  type: '#4ec9b0',
  class: '#4ec9b0',
  var: '#9cdcfe',
  string: '#ce9178',
  comment: '#6a9955',
  method: '#dcdcaa',
  op: '#d4d4d4',
  brace: '#d4d4d4',
  p: '#d4d4d4',
  w: '#d4d4d4',
};

export default function HeroSection() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= javaCode.length) { clearInterval(timer); return prev; }
        return prev + 1;
      });
    }, 90);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flex h-full min-h-[calc(100vh-120px)] flex-col bg-[var(--vscode-editor)]">
      {/* Breadcrumb */}
      <div className="flex h-8 shrink-0 items-center gap-1 border-b border-[var(--vscode-border)] px-4">
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">src</span>
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">/</span>
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">main</span>
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">/</span>
        <span className="mono-ui text-[12px] font-medium text-[var(--vscode-text)]">Developer.java</span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Code editor column */}
        <div className="flex flex-1 overflow-auto">
          {/* Line numbers */}
          <div className="sticky left-0 z-10 min-w-[48px] select-none bg-[var(--vscode-editor)] px-3 pt-4 text-right">
            {javaCode.map((_, i) => (
              <div key={i} className="mono-ui h-6 text-[13px] leading-6 text-[#495162]">
                {i + 1}
              </div>
            ))}
          </div>

          {/* Code lines */}
          <div className="flex-1 overflow-x-auto px-2 pt-4">
            {javaCode.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: i < visibleLines ? 1 : 0 }}
                transition={{ duration: 0.06 }}
                className="mono-ui flex h-6 items-center text-[13px] leading-6 hover:bg-[#1a1f2b]"
              >
                {line.tokens.length === 0 ? (
                  <span>&nbsp;</span>
                ) : (
                  line.tokens.map((tok, j) => (
                    <span key={j} style={{ color: COLOR[tok.t] ?? '#d4d4d4', whiteSpace: 'pre' }}>
                      {tok.v}
                    </span>
                  ))
                )}
                {i === visibleLines - 1 && visibleLines < javaCode.length && (
                  <motion.span
                    className="ml-0.5 inline-block h-[14px] w-[2px] bg-[var(--vscode-text)]"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Minimap */}
          <div className="hidden w-20 shrink-0 overflow-hidden bg-[var(--vscode-editor)] pt-4 opacity-30 lg:block">
            {javaCode.slice(0, visibleLines).map((line, i) => (
              <div key={i} className="flex h-[3px] my-[1.5px] items-center overflow-hidden">
                {line.tokens.map((tok, j) => (
                  <span
                    key={j}
                    className="inline-block h-[2px] shrink-0"
                    style={{ width: Math.min(tok.v.length * 2, 16), backgroundColor: COLOR[tok.t] ?? '#d4d4d4' }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Right outline panel */}
        <div className="hidden w-[300px] shrink-0 flex-col overflow-auto border-l border-[var(--vscode-border)] xl:flex">
          <div className="flex h-8 shrink-0 items-center border-b border-[var(--vscode-border)] bg-[var(--vscode-tabs)] px-3">
            <span className="mono-ui text-[11px] uppercase tracking-widest text-[var(--vscode-text-muted)]">OUTLINE</span>
          </div>
          <div className="flex-1 space-y-5 overflow-auto p-5">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <div className="mono-ui mb-1.5 text-[10px] uppercase tracking-widest text-[var(--vscode-accent)]">● Developer.java</div>
              <h1 className="text-[22px] font-bold leading-tight tracking-tight text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
                Shubham Khare
              </h1>
              <p className="mt-1 text-[13px] text-[var(--vscode-text-muted)]">Senior Software Engineer</p>
            </motion.div>

            <div className="border-t border-[var(--vscode-border)]" />

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="space-y-2">
              <div className="mono-ui text-[10px] uppercase tracking-widest text-[var(--vscode-text-muted)]">Properties</div>
              {[
                { k: 'experience', v: '5+ years', c: '#4ec9b0' },
                { k: 'systems_built', v: '20+', c: '#569cd6' },
                { k: 'location', v: 'India / Remote', c: '#ce9178' },
                { k: 'availability', v: 'Open', c: '#4ec9b0' },
              ].map((s) => (
                <div key={s.k} className="flex items-center justify-between">
                  <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">{s.k}</span>
                  <span className="mono-ui text-[12px] font-semibold" style={{ color: s.c }}>{s.v}</span>
                </div>
              ))}
            </motion.div>

            <div className="border-t border-[var(--vscode-border)]" />

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="space-y-1.5">
              <div className="mono-ui text-[10px] uppercase tracking-widest text-[var(--vscode-text-muted)]">Focus</div>
              {['Backend Systems', 'Distributed Arch', 'Cloud Native', 'DevOps / CI-CD', 'System Design'].map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--vscode-accent)]" />
                  <span className="mono-ui text-[12px] text-[var(--vscode-text)]">{f}</span>
                </div>
              ))}
            </motion.div>

            <div className="border-t border-[var(--vscode-border)]" />

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="space-y-2">
              <motion.button
                className="w-full rounded-[4px] bg-[var(--vscode-accent)] py-2 text-[13px] font-semibold text-white hover:opacity-90"
                whileTap={{ scale: 0.97 }}
              >
                View Projects →
              </motion.button>
              <motion.button
                className="w-full rounded-[4px] border border-[var(--vscode-border)] py-2 text-[13px] text-[var(--vscode-text)] hover:bg-[var(--vscode-hover)]"
                whileTap={{ scale: 0.97 }}
              >
                Contact Me
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile bottom bar */}
      <div className="flex shrink-0 items-center justify-between border-t border-[var(--vscode-border)] bg-[var(--vscode-tabs)] px-4 py-3 xl:hidden">
        <div>
          <p className="text-[16px] font-bold text-white" style={{ fontFamily: "'Inter', sans-serif" }}>Shubham Khare</p>
          <p className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">Senior Software Engineer · India</p>
        </div>
        <button className="rounded-[4px] bg-[var(--vscode-accent)] px-4 py-2 text-[13px] font-semibold text-white">
          Projects →
        </button>
      </div>
    </section>
  );
}
