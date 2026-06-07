'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Tab {
  id: string;
  label: string;
}

interface TabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onTabClose?: (tabId: string) => void;
}

export default function TabBar({ tabs, activeTab, onTabChange, onTabClose }: TabBarProps) {
  return (
    <div className="flex h-9 shrink-0 items-center overflow-x-auto border-b border-[var(--vscode-border)] bg-[var(--vscode-tabs)] scrollbar-none" style={{ scrollbarWidth: 'none' }}>
      <AnimatePresence mode="popLayout">
        {tabs.map((tab) => (
          <motion.div
            key={tab.id}
            layout
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            className={`editor-tab ${activeTab === tab.id ? 'active' : ''} group relative flex h-full cursor-pointer items-center gap-2 px-3`}
            onClick={() => onTabChange(tab.id)}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute left-0 right-0 top-0 h-[2px] bg-[var(--vscode-accent)]"
              />
            )}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className={activeTab === tab.id ? 'text-[var(--vscode-accent)]' : 'text-[var(--vscode-text-muted)]'}>
              <path d="M14.5 2H7.71l-.85-.85L6.51 1h-5l-.5.5v11l.5.5H7v-1H1.99V6h4.49l.35-.15.86-.86H14v1.5l-.001 4.5H13v1h1.5l.5-.5v-9l-.5-.5z"/>
            </svg>
            <span className={`mono-ui text-[13px] ${activeTab === tab.id ? 'text-[var(--vscode-text)]' : 'text-[var(--vscode-text-muted)]'}`}>
              {tab.label}
            </span>
            {onTabClose && tabs.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onTabClose(tab.id);
                }}
                className="ml-1 rounded-sm p-0.5 opacity-0 transition-opacity hover:bg-[var(--vscode-hover)] group-hover:opacity-100"
              >
                <X size={14} />
              </button>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
