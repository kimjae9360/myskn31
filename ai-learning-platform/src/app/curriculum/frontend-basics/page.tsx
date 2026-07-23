"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Star, Lock } from "lucide-react";

const UNITS = [
  {
    "id": "html",
    "title": "Unit 1: HTML 뼈대 만들기",
    "desc": "웹의 뼈대를 세우는 가장 기본적인 마크업 언어",
    "color": "#E44D26",
    "shadow": "#C03A16",
    "stages": [
      {
        "id": "html_intro",
        "title": "HTML 개요",
        "type": "theory",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "html_tags",
        "title": "기본 태그",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "html_lists",
        "title": "리스트 만들기",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "html_links",
        "title": "링크와 이미지",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      },
      {
        "id": "html_forms",
        "title": "폼 입력받기",
        "type": "practice",
        "status": "completed",
        "top": 420,
        "left": 70
      },
      {
        "id": "html_tables",
        "title": "표 만들기",
        "type": "practice",
        "status": "completed",
        "top": 520,
        "left": 50
      }
    ]
  },
  {
    "id": "css",
    "title": "Unit 2: CSS 예쁘게 꾸미기",
    "desc": "밋밋한 웹 페이지에 생기를 불어넣기",
    "color": "#264DE4",
    "shadow": "#1A36A0",
    "stages": [
      {
        "id": "css_intro",
        "title": "CSS 개요",
        "type": "theory",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "css_selectors",
        "title": "선택자 기초",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "css_colors",
        "title": "색상과 폰트",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "css_boxmodel",
        "title": "박스 모델",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      },
      {
        "id": "css_flexbox",
        "title": "플렉스박스",
        "type": "practice",
        "status": "completed",
        "top": 420,
        "left": 70
      }
    ]
  },
  {
    "id": "js",
    "title": "Unit 3: JavaScript 동적 구현",
    "desc": "웹 페이지를 살아서 움직이게 만들기",
    "color": "#F7DF1E",
    "shadow": "#CBB50F",
    "stages": [
      {
        "id": "js_intro",
        "title": "JS 기초 문법",
        "type": "theory",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "js_variables",
        "title": "변수와 연산자",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "js_dom",
        "title": "DOM 조작",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "js_events",
        "title": "이벤트 처리",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      }
    ]
  }
];

export default function FrontendCourseMapPage() {
  const router = useRouter();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem 1rem',
      position: 'relative',
      minHeight: '1000px',
      overflowX: 'hidden',
      gap: '4rem'
    }}>
      
      {UNITS.map((unit, unitIdx) => (
        <div key={unit.id} style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Unit Header */}
          <div style={{
            width: '100%',
            backgroundColor: unit.color,
            borderRadius: '1.5rem',
            padding: '2.5rem 2rem',
            color: unit.id === 'js' ? '#111111' : '#FFFFFF',
            marginBottom: '3rem',
            boxShadow: `0 6px 0 ${unit.shadow}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            zIndex: 20
          }}>
            <h2 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', fontWeight: '900', lineHeight: '1.2' }}>{unit.title}</h2>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '1.25rem', fontWeight: 'bold' }}>{unit.desc}</p>
          </div>

          {/* Path Nodes Container */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '400px', height: `${unit.stages.length * 100}px` }}>
            
            {/* Draw lines between nodes in this Unit */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
              {unit.stages.map((stage, i) => {
                if (i === unit.stages.length - 1) return null;
                const next = unit.stages[i + 1];
                const isLineActive = stage.status === 'completed' || stage.status === 'current';
                return (
                  <line
                    key={`line-${unit.id}-${i}`}
                    x1={`${stage.left}%`} y1={stage.top + 36}
                    x2={`${next.left}%`} y2={next.top + 36}
                    stroke={isLineActive ? unit.color : '#E5E5E5'}
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {unit.stages.map((stage, i) => {
              const isCompleted = stage.status === 'completed';
              const isCurrent = stage.status === 'current';
              const isLocked = stage.status === 'locked';

              return (
                <div
                  key={stage.id}
                  style={{
                    position: 'absolute',
                    top: `${stage.top}px`,
                    left: `calc(${stage.left}% - 36px)`,
                    zIndex: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {isCurrent && (
                    <div style={{
                      backgroundColor: 'var(--foreground)', color: 'var(--background)',
                      padding: '0.5rem 1rem', borderRadius: '0.75rem',
                      fontWeight: 'bold', fontSize: '0.875rem',
                      animation: 'bounce 2s infinite ease-in-out',
                      whiteSpace: 'nowrap',
                      position: 'relative',
                      marginBottom: '0.25rem'
                    }}>
                      시작!
                    </div>
                  )}

                  {isLocked ? (
                    <button
                      disabled
                      style={{
                        width: '72px', height: '72px', borderRadius: '50%',
                        backgroundColor: '#F0E6D2', color: '#BBAA88',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: 'none', cursor: 'not-allowed',
                        boxShadow: '0 6px 0 #E5D5B5'
                      }}
                    >
                      <Lock size={32} />
                    </button>
                  ) : (
                    <div onClick={(e) => {
                      if (isCompleted) {
                        const skip = window.confirm("이미 완료한 학습입니다. 스킵하고 다음으로 넘어갈까요?");
                        if (skip) {
                          const nextStage = unit.stages[i + 1];
                          if (nextStage) {
                            router.push(`/curriculum/frontend-basics/${nextStage.id}`);
                          } else {
                            alert("해당 Unit의 마지막 학습입니다.");
                          }
                        } else {
                          router.push(`/curriculum/frontend-basics/${stage.id}`);
                        }
                      } else {
                        router.push(`/curriculum/frontend-basics/${stage.id}`);
                      }
                    }}>
                      <button style={{
                        width: '72px', height: '72px', borderRadius: '50%',
                        backgroundColor: isCompleted ? '#FFB800' : unit.color,
                        color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: 'none', cursor: 'pointer',
                        boxShadow: `0 6px 0 ${isCompleted ? '#E5A600' : unit.shadow}`,
                        transition: 'transform 0.1s',
                      }}
                      onMouseDown={(e) => {
                        e.currentTarget.style.transform = 'translateY(6px)';
                        e.currentTarget.style.boxShadow = '0 0 0 transparent';
                      }}
                      onMouseUp={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = `0 6px 0 ${isCompleted ? '#E5A600' : unit.shadow}`;
                      }}
                      >
                        {isCompleted ? <Star size={36} fill="white" /> : <Star size={36} />}
                      </button>
                    </div>
                  )}

                  <div style={{
                    fontWeight: 'bold',
                    color: isLocked ? 'var(--muted-foreground)' : 'var(--foreground)',
                    fontSize: '1.1rem',
                    backgroundColor: 'var(--background)',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '0.5rem',
                    whiteSpace: 'nowrap'
                  }}>
                    {stage.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
