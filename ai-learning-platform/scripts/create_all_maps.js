const fs = require('fs');
const path = require('path');

const courses = {
  'ml-basics': {
    title: '머신러닝 (Machine Learning)',
    desc: '데이터를 통한 예측 모델의 세계',
    color: '#FFB800',
    shadow: '#E5A600',
    stages: [
      { id: "intro_ml", title: "머신러닝 개요", type: "theory" },
      { id: "regression", title: "회귀 (Regression)", type: "practice" },
      { id: "classification", title: "분류 (Classification)", type: "practice" },
      { id: "clustering", title: "군집화 (Clustering)", type: "theory" },
      { id: "evaluation", title: "모델 평가", type: "practice" },
    ]
  },
  'dl-basics': {
    title: '딥러닝 (Deep Learning)',
    desc: '인공신경망으로 배우는 깊은 지능',
    color: '#FF4B4B',
    shadow: '#D93D3D',
    stages: [
      { id: "intro_dl", title: "딥러닝 개요", type: "theory" },
      { id: "neural_net", title: "인공신경망 기초", type: "practice" },
      { id: "activation", title: "활성화 함수", type: "theory" },
      { id: "cnn", title: "이미지 처리 (CNN)", type: "practice" },
      { id: "rnn", title: "순차 데이터 (RNN)", type: "theory" },
    ]
  },
  'llm-basics': {
    title: '거대 언어 모델 (LLM)',
    desc: 'ChatGPT의 원리와 활용',
    color: '#CE82FF',
    shadow: '#A568CC',
    stages: [
      { id: "intro_llm", title: "LLM이란?", type: "theory" },
      { id: "prompt", title: "프롬프트 엔지니어링", type: "practice" },
      { id: "api_usage", title: "OpenAI API 활용", type: "practice" },
      { id: "fine_tuning", title: "파인튜닝 기초", type: "theory" },
    ]
  },
  'rag-basics': {
    title: '검색 증강 생성 (RAG)',
    desc: '외부 데이터를 활용한 똑똑한 LLM',
    color: '#2B2B2B',
    shadow: '#111111',
    stages: [
      { id: "intro_rag", title: "RAG 개요", type: "theory" },
      { id: "vector_db", title: "벡터 데이터베이스", type: "practice" },
      { id: "retriever", title: "문서 검색기", type: "practice" },
      { id: "rag_chain", title: "RAG 체인 만들기", type: "practice" },
    ]
  }
};

const tops = [20, 120, 220, 320, 420, 520, 620];
const lefts = [50, 30, 60, 40, 70, 50, 30];

for (const [courseId, data] of Object.entries(courses)) {
  const dirPath = path.join('src/app/curriculum', courseId);
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

  const stagesStr = data.stages.map((s, i) => 
    `  { id: "${s.id}", title: "${s.title}", type: "${s.type}", status: "completed", top: ${tops[i]}, left: ${lefts[i]} }`
  ).join(',\n');

  const content = `"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Star, Lock } from "lucide-react";

const STAGES = [
${stagesStr}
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
        backgroundColor: '${data.color}',
        borderRadius: '1.5rem',
        padding: '2.5rem 2rem',
        color: '#FFFFFF',
        marginBottom: '3rem',
        boxShadow: '0 6px 0 ${data.shadow}',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', fontWeight: '900', lineHeight: '1.2' }}>${data.title}</h2>
        <p style={{ margin: 0, opacity: 0.9, fontSize: '1.25rem', fontWeight: 'bold' }}>${data.desc}</p>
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
                key={\`line-\${i}\`}
                x1={\`\${stage.left}%\`} y1={stage.top + 36}
                x2={\`\${next.left}%\`} y2={next.top + 36}
                stroke={isLineActive ? '${data.color}' : '#E5E5E5'}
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
                top: \`\${stage.top}px\`,
                left: \`calc(\${stage.left}% - 36px)\`,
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
                        router.push(\`/curriculum/${courseId}/\${nextStage.id}\`);
                      } else {
                        alert("이 코스의 마지막 학습입니다.");
                      }
                    } else {
                      router.push(\`/curriculum/${courseId}/\${stage.id}\`);
                    }
                  } else {
                    router.push(\`/curriculum/${courseId}/\${stage.id}\`);
                  }
                }}>
                  <button style={{
                    width: '72px', height: '72px', borderRadius: '50%',
                    backgroundColor: isCompleted ? '#FFB800' : '${data.color}',
                    color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: 'none', cursor: 'pointer',
                    boxShadow: \`0 6px 0 \${isCompleted ? '#E5A600' : '${data.shadow}'}\`,
                    transition: 'transform 0.1s',
                  }}
                  onMouseDown={(e) => {
                    e.currentTarget.style.transform = 'translateY(6px)';
                    e.currentTarget.style.boxShadow = '0 0 0 transparent';
                  }}
                  onMouseUp={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = \`0 6px 0 \${isCompleted ? '#E5A600' : '${data.shadow}'}\`;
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

      <style>{\`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      \`}</style>
    </div>
  );
}
`;

  fs.writeFileSync(path.join(dirPath, 'page.tsx'), content);
  
  // Create dummy pages for stages
  data.stages.forEach(s => {
    const stageDir = path.join(dirPath, s.id);
    if (!fs.existsSync(stageDir)) fs.mkdirSync(stageDir, {recursive: true});
    const dummyContent = `export default function Page() { return <div style={{padding: '2rem'}}><h1>${s.title} (준비 중인 학습)</h1></div>; }`;
    fs.writeFileSync(path.join(stageDir, 'page.tsx'), dummyContent);
  });
}
