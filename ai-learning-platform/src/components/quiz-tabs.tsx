"use client";

import { useState } from "react";
import { PythonPlayground } from "./python-playground";

interface QuizTabsProps {
  questionText: string;
  options: { id: string; text: string }[];
  selectedOptionId: string;
  onOptionSelect: (id: string) => void;
  codeInstruction: string;
  initialCode: string;
}

export function QuizTabs({
  questionText,
  options,
  selectedOptionId,
  onOptionSelect,
  codeInstruction,
  initialCode
}: QuizTabsProps) {
  const [activeTab, setActiveTab] = useState<"objective" | "subjective">("objective");

  return (
    <div style={{ width: '100%' }}>
      {/* Tab Header */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '1.5rem', 
        borderBottom: '2px solid var(--sidebar-border)',
        paddingBottom: '0.5rem'
      }}>
        <button
          onClick={() => setActiveTab("objective")}
          style={{
            background: 'transparent',
            border: 'none',
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: activeTab === "objective" ? 'var(--primary)' : 'var(--muted-foreground)',
            cursor: 'pointer',
            padding: '0.5rem 1rem',
            borderBottom: activeTab === "objective" ? '4px solid var(--primary)' : '4px solid transparent',
            marginBottom: '-10px'
          }}
        >
          📝 객관식 풀기
        </button>
        <button
          onClick={() => setActiveTab("subjective")}
          style={{
            background: 'transparent',
            border: 'none',
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: activeTab === "subjective" ? 'var(--primary)' : 'var(--muted-foreground)',
            cursor: 'pointer',
            padding: '0.5rem 1rem',
            borderBottom: activeTab === "subjective" ? '4px solid var(--primary)' : '4px solid transparent',
            marginBottom: '-10px'
          }}
        >
          💻 직접 코드 치기
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "objective" ? (
        <div style={{ animation: 'fadeIn 0.3s' }}>
          <p style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{questionText}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => onOptionSelect(opt.id)}
                style={{
                  padding: '1rem',
                  fontSize: '1.15rem',
                  textAlign: 'left',
                  backgroundColor: selectedOptionId === opt.id ? 'rgba(255, 184, 0, 0.1)' : 'var(--card-bg)',
                  border: `2px solid ${selectedOptionId === opt.id ? '#FFB800' : 'var(--card-border)'}`,
                  borderRadius: '1rem',
                  cursor: 'pointer',
                  fontWeight: selectedOptionId === opt.id ? 'bold' : 'normal',
                  color: selectedOptionId === opt.id ? '#FFB800' : 'var(--foreground)',
                  boxShadow: selectedOptionId === opt.id ? '0 4px 0 #E5A600' : '0 4px 0 var(--sidebar-border)',
                }}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ animation: 'fadeIn 0.3s' }}>
          <p style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>{codeInstruction}</p>
          <div style={{ border: '2px solid var(--sidebar-border)', borderRadius: '1rem', overflow: 'hidden' }}>
            <PythonPlayground initialCode={initialCode} />
          </div>
        </div>
      )}
    </div>
  );
}
