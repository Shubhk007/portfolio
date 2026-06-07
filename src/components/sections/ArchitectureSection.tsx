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
    <section className="min-h-screen px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* File Tab */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[#569cd6]">🏗️</span>
          <h2 className="text-2xl font-mono text-[#4ec9b0]">Architecture.md</h2>
        </div>

        <div className="mb-6">
          <span className="text-[#6a9955] text-sm">
            # Microservices System Architecture
          </span>
        </div>

        {/* Architecture Diagram */}
        <div className="bg-[#1e1e1e] border border-[#3e3e42] rounded-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-mono text-[#cccccc]">System Overview</h3>
            <button
              onClick={handleStartFlow}
              className="px-4 py-2 bg-[#007acc] hover:bg-[#005a9e] text-white rounded text-sm transition-colors"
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
                className="bg-[#2d2d2d] border border-[#569cd6] rounded-lg p-4"
              >
                <div className="text-[#569cd6] font-mono font-bold mb-2">🌐 Client</div>
                <p className="text-xs text-[#858585]">Web/Mobile Apps</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#2d2d2d] border border-[#4ec9b0] rounded-lg p-4"
              >
                <div className="text-[#4ec9b0] font-mono font-bold mb-2">⚖️ Load Balancer</div>
                <p className="text-xs text-[#858585]">Nginx/HAProxy</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#2d2d2d] border border-[#c586c0] rounded-lg p-4"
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
                className="bg-[#2d2d2d] border border-[#dcdcaa] rounded-lg p-4"
              >
                <div className="text-[#dcdcaa] font-mono font-bold mb-2">👤 User Service</div>
                <p className="text-xs text-[#858585]">Authentication & Profiles</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#2d2d2d] border border-[#dcdcaa] rounded-lg p-4"
              >
                <div className="text-[#dcdcaa] font-mono font-bold mb-2">📦 Order Service</div>
                <p className="text-xs text-[#858585]">Order Processing</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#2d2d2d] border border-[#dcdcaa] rounded-lg p-4"
              >
                <div className="text-[#dcdcaa] font-mono font-bold mb-2">💳 Payment Service</div>
                <p className="text-xs text-[#858585]">Payment Gateway</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#2d2d2d] border border-[#ce9178] rounded-lg p-4"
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
                className="bg-[#2d2d2d] border border-[#f48771] rounded-lg p-4"
              >
                <div className="text-[#f48771] font-mono font-bold mb-2">⚡ Redis Cache</div>
                <p className="text-xs text-[#858585]">In-Memory Cache</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#2d2d2d] border border-[#4fc1ff] rounded-lg p-4"
              >
                <div className="text-[#4fc1ff] font-mono font-bold mb-2">🗄️ PostgreSQL</div>
                <p className="text-xs text-[#858585]">Primary Database</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#2d2d2d] border border-[#89d185] rounded-lg p-4"
              >
                <div className="text-[#89d185] font-mono font-bold mb-2">☸️ Kubernetes</div>
                <p className="text-xs text-[#858585]">Container Orchestration</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#2d2d2d] border border-[#007acc] rounded-lg p-4"
              >
                <div className="text-[#007acc] font-mono font-bold mb-2">📊 Monitoring</div>
                <p className="text-xs text-[#858585]">Grafana + Prometheus</p>
              </motion.div>
            </div>
          </div>

          {/* Architecture Details */}
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <div className="bg-[#2d2d2d] border border-[#3e3e42] rounded p-4">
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

            <div className="bg-[#2d2d2d] border border-[#3e3e42] rounded p-4">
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
      </motion.div>
    </section>
  );
}
