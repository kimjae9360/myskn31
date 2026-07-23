"use client";

import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import { CheckCircle2, XCircle, RefreshCw, ArrowRight, BookOpen, Code } from "lucide-react";
import { PythonPlayground } from "./python-playground";

interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

interface Question {
  question: string;
  options: (Option | string)[];
  correctAnswer?: string;
  explanation?: string;
}

interface NormalizedQuestion {
  question: string;
  options: Option[];
}

interface CodingMission {
  title: string;
  description: string;
  initialCode: string;
  solutionCode?: string;
  explanation?: string;
}

interface QuizModuleProps {
  questionBank: Question[];
  codingMissions?: CodingMission[];
}

export function QuizModule({ questionBank, codingMissions = [] }: QuizModuleProps) {
  const [activeTab, setActiveTab] = useState<'objective' | 'subjective'>('objective');

  // 객관식 상태
  const [displayedQuestions, setDisplayedQuestions] = useState<NormalizedQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, string | null>>({});
  const [showConfetti, setShowConfetti] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [usedQuestionIds, setUsedQuestionIds] = useState<Set<string>>(new Set());

  // 객관식 문제 로직
  const normalizeQuestion = (q: Question): NormalizedQuestion => {
    const isStringArray = q.options.length > 0 && typeof q.options[0] === 'string';
    if (isStringArray) {
      return {
        question: q.question,
        options: (q.options as string[]).map((optText, idx) => ({
          id: (idx + 1).toString(),
          text: optText,
          isCorrect: optText === q.correctAnswer,
          explanation: q.explanation || ""
        }))
      };
    }
    return q as NormalizedQuestion;
  };

  const loadRandomQuestions = () => {
    if (!questionBank || questionBank.length === 0) return;
    let availableQuestions = questionBank.filter(q => !usedQuestionIds.has(q.question));
    const targetCount = Math.min(10, questionBank.length);
    if (availableQuestions.length < targetCount || availableQuestions.length === 0) {
      availableQuestions = [...questionBank];
      setUsedQuestionIds(new Set());
    }
    const shuffled = [...availableQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, targetCount).map(normalizeQuestion);
    setDisplayedQuestions(selected);
    const newUsed = new Set(usedQuestionIds);
    selected.forEach(q => newUsed.add(q.question));
    setUsedQuestionIds(newUsed);
    setAnswers({});
    setShowConfetti(false);
    setCurrentIndex(0);
  };

  useEffect(() => {
    loadRandomQuestions();
  }, [questionBank]);

  const handleSelect = (qIndex: number, optionId: string, isCorrect: boolean) => {
    if (answers[qIndex]) return;
    setAnswers(prev => ({ ...prev, [qIndex]: optionId }));
    if (isCorrect) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const handleNext = () => {
    if (currentIndex < displayedQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      {showConfetti && activeTab === 'objective' && <Confetti recycle={false} numberOfPieces={200} />}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--sidebar-border)', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <button
          onClick={() => setActiveTab('objective')}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.75rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer',
            fontWeight: 'bold', fontSize: '1rem',
            border: 'none', transition: 'all 0.2s',
            backgroundColor: activeTab === 'objective' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'objective' ? '#fff' : 'var(--muted-foreground)'
          }}
        >
          <BookOpen size={18} /> 객관식 점검
        </button>
        {codingMissions.length > 0 && (
          <button
            onClick={() => setActiveTab('subjective')}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer',
              fontWeight: 'bold', fontSize: '1rem',
              border: 'none', transition: 'all 0.2s',
              backgroundColor: activeTab === 'subjective' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'subjective' ? '#fff' : 'var(--muted-foreground)'
            }}
          >
            <Code size={18} /> 주관식 실습 (코드 작성)
          </button>
        )}
      </div>

      {/* Objective Quiz Content */}
      {activeTab === 'objective' && displayedQuestions.length > 0 && (
        <>
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '1.5rem' }}>
            <button 
              onClick={loadRandomQuestions}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: 'var(--accent)', color: 'var(--foreground)',
                border: '1px solid var(--sidebar-border)', padding: '0.5rem 1rem',
                borderRadius: '0.5rem', cursor: 'pointer', fontSize: '0.9rem'
              }}
            >
              <RefreshCw size={16} /> 전체 문제 다시 섞기
            </button>
          </div>

          <div style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--card-border)',
            borderRadius: '1rem',
            padding: '1.5rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '1rem', textAlign: 'right' }}>
              문제 {currentIndex + 1} / {displayedQuestions.length}
            </div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              <span style={{ color: 'var(--primary)', marginRight: '0.5rem' }}>Q{currentIndex + 1}.</span>
              {displayedQuestions[currentIndex].question}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {displayedQuestions[currentIndex].options.map((opt) => {
                const isSelected = answers[currentIndex] === opt.id;
                const isAnswerRevealed = answers[currentIndex] !== undefined;
                
                let bgColor = 'var(--accent)';
                let borderColor = 'var(--sidebar-border)';
                
                if (isAnswerRevealed) {
                  if (opt.isCorrect) {
                    bgColor = 'rgba(34, 197, 94, 0.1)';
                    borderColor = 'var(--success)';
                  } else if (isSelected && !opt.isCorrect) {
                    bgColor = 'rgba(239, 68, 68, 0.1)';
                    borderColor = 'var(--error)';
                  }
                } else if (isSelected) {
                  borderColor = 'var(--primary)';
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelect(currentIndex, opt.id, opt.isCorrect)}
                    disabled={isAnswerRevealed}
                    style={{
                      padding: '1rem', background: bgColor, border: `1px solid ${borderColor}`,
                      borderRadius: '0.5rem', cursor: isAnswerRevealed ? 'default' : 'pointer',
                      textAlign: 'left', transition: 'all 0.2s ease', color: 'var(--foreground)',
                      display: 'flex', alignItems: 'flex-start', gap: '0.75rem'
                    }}
                  >
                    <div style={{
                      minWidth: '24px', height: '24px', borderRadius: '50%',
                      border: `2px solid ${borderColor}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.8rem', fontWeight: 600,
                      background: isSelected ? borderColor : 'transparent',
                      color: isSelected ? '#fff' : 'var(--foreground)'
                    }}>
                      {opt.id}
                    </div>
                    <span style={{ flex: 1, lineHeight: '1.6', fontSize: '1rem' }}>{opt.text}</span>
                    {isAnswerRevealed && opt.isCorrect && <CheckCircle2 color="var(--success)" />}
                    {isAnswerRevealed && isSelected && !opt.isCorrect && <XCircle color="var(--error)" />}
                  </button>
                );
              })}
            </div>

            {answers[currentIndex] && (
              <div style={{
                marginTop: '1.5rem', padding: '1rem', borderRadius: '0.5rem',
                background: displayedQuestions[currentIndex].options.find(o => o.id === answers[currentIndex])?.isCorrect ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                borderLeft: `4px solid ${displayedQuestions[currentIndex].options.find(o => o.id === answers[currentIndex])?.isCorrect ? 'var(--success)' : 'var(--error)'}`,
                animation: 'fadeIn 0.5s ease'
              }}>
                <strong style={{ color: displayedQuestions[currentIndex].options.find(o => o.id === answers[currentIndex])?.isCorrect ? 'var(--success)' : 'var(--error)', display: 'block', marginBottom: '0.5rem' }}>
                  {displayedQuestions[currentIndex].options.find(o => o.id === answers[currentIndex])?.isCorrect ? '🎉 정답입니다!' : '❌ 오답입니다.'}
                </strong>
                <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1rem', whiteSpace: 'pre-wrap' }}>
                  {displayedQuestions[currentIndex].options.find(o => o.id === answers[currentIndex])?.explanation}
                </p>

                {currentIndex < displayedQuestions.length - 1 ? (
                  <button
                    onClick={handleNext}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      background: 'var(--primary)', color: '#fff', border: 'none',
                      padding: '0.5rem 1rem', borderRadius: '0.25rem',
                      cursor: 'pointer', fontWeight: 600, marginLeft: 'auto'
                    }}
                  >
                    다음 문제 <ArrowRight size={16} />
                  </button>
                ) : (
                  <div style={{ textAlign: 'right', fontWeight: 600, color: 'var(--success)' }}>
                    🎉 모든 문제를 완료했습니다! 새로운 문제를 생성해보세요.
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* Subjective Quiz Content (Coding Missions) */}
      {activeTab === 'subjective' && codingMissions.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {codingMissions.map((mission, idx) => (
            <div key={idx} style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--card-border)',
              borderRadius: '1rem',
              padding: '1.5rem',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                미션 {idx + 1}. {mission.title}
              </h3>
              <p style={{ color: 'var(--muted-foreground)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                {mission.description}
              </p>
              
              <div style={{ 
                borderRadius: '0.5rem', 
                overflow: 'hidden', 
                border: '1px solid var(--sidebar-border)' 
              }}>
                <PythonPlayground 
                  initialCode={mission.initialCode} 
                  missionTitle={mission.title}
                  missionDescription={mission.description}
                />
              </div>

              {mission.explanation && (
                <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--sidebar-bg)', borderRadius: '0.5rem', fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>
                  <strong>💡 힌트/해설:</strong> {mission.explanation}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
