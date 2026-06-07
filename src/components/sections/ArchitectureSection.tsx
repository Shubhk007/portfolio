'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const architectureNodes = [
  { id: 'client', label: 'Client', x: 50, y: 50, type: 'client' },
  { id: 'lb', label: 'Load Balancer', x: 50, y: 150, type: 'network' },
  { id: 'gateway', label: 'API Gateway', x: 50, y: 250, type: 'gateway' },
  { id: 'service1', label: 'User Service', x: 20, y: 350, type: 'service' },
  { id: 'service2', label: 'Order Service', x: 50, y: 350, type: 'service' },
  { id: 'service3', label: 'Payment Service', x: 80, y: 350, type: 'service' },
  { id: 'kafka', label: 'Kafka / Event Bus', x: 50, y: 450, type: 'messaging' },
  { id: 'redis', label: 'Redis Cache', x: 20, y: 550, type: 'cache' },
  { id: 'db', label: 'PostgreSQL', x: 50, y: 550, type: 'database' },
  { id: 'k8s', label: 'Kubernetes Cluster', x: 80, y: 550, type: 'infrastructure' },
];

const connections = [
  { from: 'client', to: 'lb' },
  { from: 'lb', to: 'gateway' },
  { from: 'gateway', to: 'service1' },
  { from: 'gateway', to: 'service2' },
  { from: 'gateway', to: 'service3' },
  { from: 'service1', to: 'kafka' },
  { from: 'service2', to: 'kafka' },
  { from: 'service3', to: 'kafka' },
  { from: 'service1', to: 'redis' },
  { from: 'service2', to: 'db' },
  { from: 'service3', to: 'db' },
];

const typeColors = {
  client: '#569cd6',
  network: '#4ec9b0',
  gateway: '#c586c0',
  service: '#dcdcaa',
  messaging: '#ce9178',
  cache: '#f48771',
  database: '#4fc1ff',
  infrastructure: '#89d185',
};

export default function ArchitectureSection() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [requestFlow, setRequestFlow] = useState(false);

  const handleStartFlow = () => {
    setRequestFlow(true);
    setTimeout(() => setRequestFlow(false), 3000);
  };

  return (
    <section className="flex min-h-[calc(100vh-120px)] flex-col bg-[var(--vscode-editor)]">
      {/* Breadcrumb */}
      <div className="flex h-8 shrink-0 items-center border-b border-[var(--vscode-border)] px-4">
        <span className="mono-ui text-[12px] text-[var(--vscode-text-muted)]">src / arch /</span>
        <span className="mono-ui text-[12px] font-medium text-[var(--vscode-text)]">Architecture.md</span>
      </div>
      <div className="flex-1 overflow-auto px-4 py-6 sm:px-8">
      <div className="section-wrap">
        <div className="section-intro">
          <span className="eyebrow">System Design</span>
          <h2 className="text-[28px] font-bold tracking-tight text-white" style={{ fontFamily: "'Inter', sans-serif" }}>Architecture</h2>
          <p className="mt-1 text-[13px] leading-6 text-[var(--vscode-text-muted)]">Microservices system — separated concerns, clear layers, production-grade.</p>
        </div>

        {/* Architecture Diagram */}
        <div className="editor-surface overflow-hidden rounded-[6px]">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-mono text-[#cccccc]">System Overview</h3>
            <button
              onClick={handleStartFlow}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 text-sm text-white transition-colors hover:from-cyan-400 hover:to-blue-400"
            >
              Simulate Request Flow
            </button>
          </div>

          {/* Simplified Architecture Visualization */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Layer 1: Entry Points */}
            <div className="space-y-4">
              <h4 className="text-sm text-[#858585] font-mono">Entry Layer</h4>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#569cd6] font-mono font-bold mb-2">🌐 Client</div>
                <p className="text-xs text-[#858585]">Web/Mobile Apps</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#4ec9b0] font-mono font-bold mb-2">⚖️ Load Balancer</div>
                <p className="text-xs text-[#858585]">Nginx/HAProxy</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#c586c0] font-mono font-bold mb-2">🚪 API Gateway</div>
                <p className="text-xs text-[#858585]">Spring Cloud Gateway</p>
              </motion.div>
            </div>

            {/* Layer 2: Services */}
            <div className="space-y-4">
              <h4 className="text-sm text-[#858585] font-mono">Service Layer</h4>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#dcdcaa] font-mono font-bold mb-2">👤 User Service</div>
                <p className="text-xs text-[#858585]">Authentication & Profiles</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#dcdcaa] font-mono font-bold mb-2">📦 Order Service</div>
                <p className="text-xs text-[#858585]">Order Processing</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#dcdcaa] font-mono font-bold mb-2">💳 Payment Service</div>
                <p className="text-xs text-[#858585]">Payment Gateway</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#ce9178] font-mono font-bold mb-2">📡 Kafka</div>
                <p className="text-xs text-[#858585]">Event Streaming</p>
              </motion.div>
            </div>

            {/* Layer 3: Data & Infrastructure */}
            <div className="space-y-4">
              <h4 className="text-sm text-[#858585] font-mono">Data Layer</h4>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#f48771] font-mono font-bold mb-2">⚡ Redis Cache</div>
                <p className="text-xs text-[#858585]">In-Memory Cache</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#4fc1ff] font-mono font-bold mb-2">🗄️ PostgreSQL</div>
                <p className="text-xs text-[#858585]">Primary Database</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#89d185] font-mono font-bold mb-2">☸️ Kubernetes</div>
                <p className="text-xs text-[#858585]">Container Orchestration</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-surface rounded-2xl p-4"
              >
                <div className="text-[#007acc] font-mono font-bold mb-2">📊 Monitoring</div>
                <p className="text-xs text-[#858585]">Grafana + Prometheus</p>
              </motion.div>
            </div>
          </div>

          {/* Architecture Details */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="card-surface rounded-2xl p-4">
              <h4 className="text-[#4ec9b0] font-mono mb-3">Key Features</h4>
              <ul className="space-y-2 text-sm text-[#cccccc]">
                <li className="flex items-start gap-2">
                  <span className="text-[#89d185]">✓</span>
                  <span>Horizontal scaling with Kubernetes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#89d185]">✓</span>
                  <span>Event-driven communication</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#89d185]">✓</span>
                  <span>Distributed caching layer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#89d185]">✓</span>
                  <span>Service mesh for observability</span>
                </li>
              </ul>
            </div>

            <div className="card-surface rounded-2xl p-4">
              <h4 className="text-[#4ec9b0] font-mono mb-3">Technologies</h4>
              <ul className="space-y-2 text-sm text-[#cccccc]">
                <li className="flex items-start gap-2">
                  <span className="text-[#569cd6]">•</span>
                  <span>Java Spring Boot microservices</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#569cd6]">•</span>
                  <span>Docker containerization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#569cd6]">•</span>
                  <span>GCP cloud infrastructure</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#569cd6]">•</span>
                  <span>CI/CD with Jenkins</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
