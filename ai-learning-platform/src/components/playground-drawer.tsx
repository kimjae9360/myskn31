"use client";

import { useState } from "react";
import { TerminalSquare, X } from "lucide-react";
import { PythonPlayground } from "./python-playground";

interface PlaygroundDrawerProps {
  missionTitle?: string;
  missionDescription?: string;
  initialCode?: string;
  solutionCode?: string;
  explanation?: string;
}

export function PlaygroundDrawer(props: PlaygroundDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 
        버튼을 본문 우측이나 하단에 작게 배치 (Inline 스타일) 
      */}
      <div style={{ display: 'flex', margin: '1rem 0' }}>
        <button
          onClick={() => setIsOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            backgroundColor: 'var(--primary)',
            color: '#fff',
            border: 'none',
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)',
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.opacity = '0.9'}
          onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
        >
          <TerminalSquare size={18} />
          💻 실습 에디터 열기
        </button>
      </div>

      {/* Drawer Overlay */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 50,
          display: 'flex',
          justifyContent: 'flex-end'
        }}
        onClick={() => setIsOpen(false)}>
          
          {/* Drawer Panel */}
          <div style={{
            width: '100%',
            maxWidth: '550px',
            backgroundColor: 'var(--background)',
            height: '100%',
            boxShadow: '-4px 0 15px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            animation: 'slideInRight 0.3s forwards',
            overflowY: 'auto'
          }}
          onClick={(e) => e.stopPropagation()}>
            
            {/* Drawer Header */}
            <div style={{
              padding: '1rem 1.5rem',
              borderBottom: '1px solid var(--sidebar-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: 'var(--card-bg)',
              position: 'sticky',
              top: 0,
              zIndex: 10
            }}>
              <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--foreground)' }}>
                파이썬 실습실
              </h3>
              <button 
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--foreground)'
                }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Drawer Content */}
            <div style={{ padding: '1.5rem', flex: 1, backgroundColor: 'var(--sidebar-bg)' }}>
              <PythonPlayground {...props} />
            </div>

          </div>
        </div>
      )}
      
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}
