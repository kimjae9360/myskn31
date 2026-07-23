"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Star, Lock } from "lucide-react";

const UNITS = [
  {
    "id": "unit1",
    "title": "Unit 1: 파이썬 첫걸음과 입출력",
    "desc": "기본적인 출력과 변수 개념을 익힙니다.",
    "color": "#1CB0F6",
    "shadow": "#1899D6",
    "stages": [
      {
        "id": "intro",
        "title": "파이썬 개요",
        "type": "theory",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "print",
        "title": "출력 (print)",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "variables",
        "title": "변수 선언",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "input",
        "title": "입력 (input)",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      },
      {
        "id": "operators",
        "title": "기본 연산자",
        "type": "practice",
        "status": "completed",
        "top": 420,
        "left": 70
      }
    ]
  },
  {
    "id": "unit2",
    "title": "Unit 2: 리스트(List) 완전 정복",
    "desc": "데이터를 줄세워 관리하는 마법의 상자",
    "color": "#FFB800",
    "shadow": "#E5A600",
    "stages": [
      {
        "id": "list_intro",
        "title": "리스트 생성",
        "type": "theory",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "list_indexing",
        "title": "인덱싱 (Indexing)",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "list_slicing",
        "title": "슬라이싱 (Slicing)",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "list_methods_1",
        "title": "추가와 삭제",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      },
      {
        "id": "list_methods_2",
        "title": "정렬과 뒤집기",
        "type": "practice",
        "status": "completed",
        "top": 420,
        "left": 70
      },
      {
        "id": "list_2d",
        "title": "2차원 리스트",
        "type": "practice",
        "status": "completed",
        "top": 520,
        "left": 50
      }
    ]
  },
  {
    "id": "unit3",
    "title": "Unit 3: 제어문 (if, for, while)",
    "desc": "코드의 흐름을 내 마음대로 조종하기",
    "color": "#FF4B4B",
    "shadow": "#D93D3D",
    "stages": [
      {
        "id": "if_basic",
        "title": "조건문 (if)",
        "type": "practice",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "if_elif",
        "title": "다중 조건 (elif)",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "for_loop",
        "title": "반복문 (for)",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "for_range",
        "title": "range 함수",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      },
      {
        "id": "while_loop",
        "title": "반복문 (while)",
        "type": "practice",
        "status": "completed",
        "top": 420,
        "left": 70
      },
      {
        "id": "break_continue",
        "title": "흐름 제어",
        "type": "practice",
        "status": "completed",
        "top": 520,
        "left": 50
      }
    ]
  },
  {
    "id": "unit4",
    "title": "Unit 4: 딕셔너리와 세트",
    "desc": "키와 값, 그리고 집합 다루기",
    "color": "#CE82FF",
    "shadow": "#A568CC",
    "stages": [
      {
        "id": "dict_intro",
        "title": "딕셔너리 생성",
        "type": "practice",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "dict_methods",
        "title": "키와 값 다루기",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "set_intro",
        "title": "세트(Set) 생성",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "set_operations",
        "title": "집합 연산",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      }
    ]
  },
  {
    "id": "unit5",
    "title": "Unit 5: 함수와 모듈",
    "desc": "코드를 재사용하는 똑똑한 방법",
    "color": "#FF9600",
    "shadow": "#D97D00",
    "stages": [
      {
        "id": "func_intro",
        "title": "함수 정의하기",
        "type": "practice",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "func_args",
        "title": "매개변수와 반환값",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "func_scope",
        "title": "변수의 범위",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "module_intro",
        "title": "모듈 임포트",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      }
    ]
  },
  {
    "id": "unit6",
    "title": "Unit 6: 클래스와 객체지향",
    "desc": "붕어빵 틀로 무한한 객체 만들기",
    "color": "#2B2B2B",
    "shadow": "#111111",
    "stages": [
      {
        "id": "class_intro",
        "title": "클래스 생성",
        "type": "practice",
        "status": "completed",
        "top": 20,
        "left": 50
      },
      {
        "id": "class_method",
        "title": "메서드 정의",
        "type": "practice",
        "status": "completed",
        "top": 120,
        "left": 30
      },
      {
        "id": "class_init",
        "title": "생성자 (__init__)",
        "type": "practice",
        "status": "completed",
        "top": 220,
        "left": 60
      },
      {
        "id": "inheritance",
        "title": "클래스 상속",
        "type": "practice",
        "status": "completed",
        "top": 320,
        "left": 40
      }
    ]
  }
];

export default function PythonCourseMapPage() {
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
            color: '#FFFFFF',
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
                            router.push(`/curriculum/python-basics/${nextStage.id}`);
                          } else {
                            alert("해당 Unit의 마지막 학습입니다.");
                          }
                        } else {
                          router.push(`/curriculum/python-basics/${stage.id}`);
                        }
                      } else {
                        router.push(`/curriculum/python-basics/${stage.id}`);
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
