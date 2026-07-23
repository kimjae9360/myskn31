"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Star, Lock } from "lucide-react";

const STAGES = [
  { id: "intro_rag", title: "RAG 개요", type: "theory", status: "completed", top: 20, left: 50 },
  { id: "vector_db", title: "벡터 데이터베이스", type: "practice", status: "completed", top: 120, left: 30 },
  { id: "retriever", title: "문서 검색기", type: "practice", status: "completed", top: 220, left: 60 },
  { id: "rag_chain", title: "RAG 체인 만들기", type: "practice", status: "completed", top: 320, left: 40 }
];

export default function CourseMapPage() {
  const router = useRouter();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem 1rem',
      position: 'relative',
      minHeight: '1000px',
      overflowX: 'hidden'
    }}>
      
      {/* Unit Header */}
      <div style={{
        width: '100%',
        maxWidth: '600px',
        backgroundColor: '#2B2B2B',
        borderRadius: '1.5rem',
        padding: '2.5rem 2rem',
        color: '#FFFFFF',
        marginBottom: '3rem',
        boxShadow: '0 6px 0 #111111',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', fontWeight: '900', lineHeight: '1.2' }}>검색 증강 생성 (RAG)</h2>
        <p style={{ margin: 0, opacity: 0.9, fontSize: '1.25rem', fontWeight: 'bold' }}>외부 데이터를 활용한 똑똑한 LLM</p>
      </div>

      {/* Path Nodes */}
      <div style={{ position: 'relative', width: '100%', maxWidth: '400px', height: '600px' }}>
        
        {/* Draw lines between nodes */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          {STAGES.map((stage, i) => {
            if (i === STAGES.length - 1) return null;
            const next = STAGES[i + 1];
            const isLineActive = stage.status === 'completed' || stage.status === 'current';
            return (
              <line
                key={`line-${i}`}
                x1={`${stage.left}%`} y1={stage.top + 36}
                x2={`${next.left}%`} y2={next.top + 36}
                stroke={isLineActive ? '#2B2B2B' : '#E5E5E5'}
                strokeWidth="12"
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {STAGES.map((stage, i) => {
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
                      const nextStage = STAGES[i + 1];
                      if (nextStage) {
                        router.push(`/curriculum/rag-basics/${nextStage.id}`);
                      } else {
                        alert("이 코스의 마지막 학습입니다.");
                      }
                    } else {
                      router.push(`/curriculum/rag-basics/${stage.id}`);
                    }
                  } else {
                    router.push(`/curriculum/rag-basics/${stage.id}`);
                  }
                }}>
                  <button style={{
                    width: '72px', height: '72px', borderRadius: '50%',
                    backgroundColor: isCompleted ? '#FFB800' : '#2B2B2B',
                    color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: 'none', cursor: 'pointer',
                    boxShadow: `0 6px 0 ${isCompleted ? '#E5A600' : '#111111'}`,
                    transition: 'transform 0.1s',
                  }}
                  onMouseDown={(e) => {
                    e.currentTarget.style.transform = 'translateY(6px)';
                    e.currentTarget.style.boxShadow = '0 0 0 transparent';
                  }}
                  onMouseUp={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = `0 6px 0 ${isCompleted ? '#E5A600' : '#111111'}`;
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

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
