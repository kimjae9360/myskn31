"use client";

import { useGameStore } from "@/store/game-store";
import { Flame, Heart, Gem } from "lucide-react";

export function AppTopNav() {
  const { hearts, streak, gems } = useGameStore();

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: 'var(--background)',
      borderBottom: '2px solid var(--sidebar-border)',
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>
      {/* Course Selector */}
      <div style={{ position: 'relative' }}>
        <button 
          onClick={() => {
            const dropdown = document.getElementById('course-dropdown');
            if (dropdown) dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
          }}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '0.75rem', 
            background: 'transparent', border: 'none', cursor: 'pointer',
            padding: '0.5rem', borderRadius: '1rem',
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--sidebar-border)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <img src="/mascot.png" alt="CodeMango" style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '50%', border: '2px solid var(--sidebar-border)' }} />
          <div style={{ textAlign: 'left' }}>
            <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--foreground)', display: 'block' }}>코스: 파이썬 기초</span>
          </div>
        </button>

        {/* Dropdown Menu */}
        <div id="course-dropdown" style={{
          display: 'none',
          position: 'absolute',
          top: '100%',
          left: 0,
          marginTop: '0.5rem',
          backgroundColor: 'var(--card-bg)',
          border: '2px solid var(--sidebar-border)',
          borderRadius: '1rem',
          boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
          width: '250px',
          zIndex: 50,
          overflow: 'hidden'
        }}>
          <div style={{ padding: '1rem', borderBottom: '2px solid var(--sidebar-border)', fontWeight: 'bold', color: 'var(--muted-foreground)' }}>학습 코스 선택</div>
          
          <button style={{ width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            onClick={() => window.location.href = '/'}
          >
            <span style={{ fontSize: '1.5rem' }}>🐍</span>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--foreground)' }}>파이썬 기초</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>단일 모드</div>
            </div>
          </button>

          <button style={{ width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            onClick={() => window.location.href = '/curriculum/frontend-basics'}
          >
            <span style={{ fontSize: '1.5rem' }}>🌐</span>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--foreground)' }}>웹 프론트엔드</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>HTML, CSS, JS</div>
            </div>
          </button>

          <button style={{ width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            onClick={() => alert('곧 오픈될 과정입니다!')}
          >
            <span style={{ fontSize: '1.5rem' }}>🔥</span>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--foreground)' }}>AI 마스터 코스</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>파이썬 + 머신러닝 + 딥러닝</div>
            </div>
          </button>
          
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {/* Streak */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FF9600', fontWeight: 'bold' }}>
          <Flame fill="#FF9600" />
          <span>{streak}</span>
        </div>

        {/* Gems */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1CB0F6', fontWeight: 'bold' }}>
          <Gem fill="#1CB0F6" />
          <span>{gems}</span>
        </div>

        {/* Hearts */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FF4B4B', fontWeight: 'bold' }}>
          <Heart fill="#FF4B4B" />
          <span>{hearts}</span>
        </div>
      </div>
    </div>
  );
}
