"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div style={{
      border: '1px solid var(--sidebar-border)',
      borderRadius: '0.75rem',
      marginBottom: '1.5rem',
      overflow: 'hidden',
      background: 'var(--card-bg)',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 1.5rem',
          background: isOpen ? 'var(--accent)' : 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          color: 'var(--foreground)',
          fontWeight: 600,
          fontSize: '1.05rem',
          transition: 'background 0.2s ease'
        }}
      >
        <span>{title}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      
      {isOpen && (
        <div style={{
          padding: '1.5rem',
          borderTop: '1px solid var(--sidebar-border)',
          animation: 'slideDown 0.3s ease-out'
        }}>
          {children}
        </div>
      )}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}
