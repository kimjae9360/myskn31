"use client";

import { TerminalSquare, X } from "lucide-react";
import { usePlaygroundStore } from "@/store/playground-store";
import { PythonPlayground } from "./python-playground";

export function GlobalPlaygroundDrawer() {
  const { isOpen, setIsOpen, code } = usePlaygroundStore();

  return (
    <>
      {/* Global Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '6rem', // Chatbot is at 2rem
          right: '2rem',
          width: '3.5rem',
          height: '3.5rem',
          borderRadius: '50%',
          backgroundColor: 'var(--primary)',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          zIndex: 40,
          transition: 'all 0.2s',
        }}
        title="전역 실습실 열기"
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <TerminalSquare size={24} />
      </button>

      {/* Drawer Panel - Always mounted to keep state, hidden via CSS transform */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        maxWidth: '550px',
        backgroundColor: 'var(--background)',
        boxShadow: isOpen ? '-4px 0 15px rgba(0,0,0,0.1)' : 'none',
        display: 'flex',
        flexDirection: 'column',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: 50,
        overflowY: 'auto'
      }}>
        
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
            파이썬 실습실 (Global)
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
          <PythonPlayground 
            initialCode={code} 
            key={code || "empty"} // Force re-mount ONLY when 'code' from store changes
            missionTitle="코드 실행해보기"
            missionDescription="본문에서 '실습실로 보내기'를 누른 코드입니다. 직접 수정하고 실행해보세요."
          />
        </div>

      </div>
      
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}
