"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Heart, Code } from "lucide-react";
import { useGameStore } from "@/store/game-store";
import Confetti from "react-confetti";
import { sounds } from "@/utils/sounds";
import { PythonPlayground } from "./python-playground";

export interface LessonStep {
  type: 'theory' | 'quiz_choice' | 'quiz_code' | 'quiz_html';
  title?: string;
  content?: React.ReactNode | string;
  question?: string;
  options?: string[];
  answer?: number;
  explanation?: string;
  initialCode?: string;
  solutionCode?: string;
  checkAnswer?: () => boolean;
}

interface LessonPlayerProps {
  lessonTitle: string;
  steps: LessonStep[];
}

export function LessonPlayer({ lessonTitle, steps }: LessonPlayerProps) {
  const router = useRouter();
  const { hearts, decreaseHeart, addXp } = useGameStore();
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userCode, setUserCode] = useState<string>("");

  const progress = (currentStepIndex / steps.length) * 100;
  const currentStep = steps[currentStepIndex];

  const handleClose = () => {
    if (confirm("학습을 중단하고 나가시겠습니까? 진행 상황이 저장되지 않을 수 있습니다.")) {
      router.back();
    }
  };

  const nextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      setSelectedOption(null);
      setUserCode("");
      setIsChecking(false);
      setIsCorrect(null);
    } else {
      addXp(15);
      sounds?.playFanfare();
      setIsFinished(true);
    }
  };

  const handleAction = () => {
    if (isFinished) {
      router.back();
      return;
    }

    if (currentStep.type === 'theory') {
      nextStep();
    } else {
      if (isChecking) {
        if (isCorrect) {
          nextStep();
        } else {
          setIsChecking(false);
          setIsCorrect(null);
        }
      } else {
        let correct = false;
        
        if (currentStep.type === 'quiz_choice') {
          if (selectedOption === null) return;
          correct = selectedOption === currentStep.answer;
        } else if (currentStep.type === 'quiz_code') {
          // Very simple validation for demo purposes
          correct = userCode.trim().length > 0 && !userCode.includes("에러");
        } else if (currentStep.checkAnswer) {
          correct = currentStep.checkAnswer();
        }

        setIsCorrect(correct);
        setIsChecking(true);
        
        if (correct) {
          sounds?.playCorrect();
        } else {
          sounds?.playIncorrect();
          decreaseHeart();
        }
      }
    }
  };

  if (hearts <= 0) {
    const hasEnoughGems = useGameStore.getState().gems >= 100;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', padding: '2rem' }}>
        <Heart size={64} color="var(--error)" fill="var(--error)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#FF4B4B' }}>하트를 모두 소진했습니다!</h2>
        <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>다시 도전하려면 하트가 필요합니다.</p>
        
        <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column', width: '100%', maxWidth: '300px' }}>
          <button 
            onClick={() => {
              if (hasEnoughGems) {
                useGameStore.getState().refillHearts();
              } else {
                alert("보석이 부족합니다!");
              }
            }}
            style={{
              padding: '1rem 2rem', backgroundColor: hasEnoughGems ? '#1CB0F6' : '#e5e5e5', color: hasEnoughGems ? 'white' : '#afafaf',
              borderRadius: '1rem', fontWeight: 'bold', fontSize: '1.2rem', border: 'none',
              cursor: hasEnoughGems ? 'pointer' : 'not-allowed', boxShadow: hasEnoughGems ? '0 4px 0 #1899D6' : '0 4px 0 #cecece',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
            }}
          >
            <span>💎 100개로 부활하기</span>
          </button>
          
          <button 
            onClick={() => router.back()}
            style={{
              padding: '1rem 2rem', backgroundColor: 'transparent', color: 'var(--muted-foreground)',
              borderRadius: '1rem', fontWeight: 'bold', fontSize: '1.2rem', border: '2px solid var(--sidebar-border)',
              cursor: 'pointer'
            }}
          >
            포기하고 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'var(--background)' }}>
      {isFinished && <Confetti recycle={false} numberOfPieces={300} />}
      
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '1rem', gap: '1rem' }}>
        <button onClick={handleClose} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--muted-foreground)' }}>
          <X size={28} />
        </button>
        
        <div style={{ flex: 1, height: '16px', backgroundColor: 'var(--sidebar-border)', borderRadius: '8px', overflow: 'hidden' }}>
          <div style={{ 
            height: '100%', 
            backgroundColor: '#FFB800', 
            width: `${isFinished ? 100 : progress}%`,
            transition: 'width 0.3s ease-out',
            borderRadius: '8px',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: '2px', left: '10px', right: '10px', height: '4px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '2px' }} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FF4B4B', fontWeight: 'bold' }}>
          <Heart fill="#FF4B4B" />
          <span>{hearts}</span>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: '800px', margin: 'auto' }}>
          
          {isFinished ? (
            <div style={{ textAlign: 'center', animation: 'fadeIn 0.5s' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
              <h2 style={{ fontSize: '2rem', color: '#FFB800', marginBottom: '1rem' }}>레슨 완료!</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--muted-foreground)', marginBottom: '2rem' }}>
                축하합니다! +15 XP를 획득하셨습니다.
              </p>
            </div>
          ) : (
            <div style={{ animation: 'slideInRight 0.3s', width: '100%' }} key={currentStepIndex}>
              
              {/* Theory Step */}
              {currentStep.type === 'theory' && (
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1.5rem', border: '2px solid var(--sidebar-border)' }}>
                  {typeof currentStep.content === 'string' ? (
                    <div dangerouslySetInnerHTML={{ __html: currentStep.content.replace(/\\n/g, '<br/>') }} style={{ fontSize: '1.2rem', lineHeight: '1.8' }} />
                  ) : (
                    currentStep.content
                  )}
                </div>
              )}

              {/* Quiz Choice Step */}
              {currentStep.type === 'quiz_choice' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{currentStep.question}</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {currentStep.options?.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => !isChecking && setSelectedOption(idx)}
                        style={{
                          padding: '1.5rem',
                          borderRadius: '1rem',
                          border: `2px solid ${selectedOption === idx ? '#1CB0F6' : 'var(--sidebar-border)'}`,
                          backgroundColor: selectedOption === idx ? 'rgba(28, 176, 246, 0.1)' : 'white',
                          color: selectedOption === idx ? '#1CB0F6' : 'var(--foreground)',
                          fontSize: '1.2rem',
                          fontWeight: 'bold',
                          textAlign: 'left',
                          cursor: isChecking ? 'default' : 'pointer',
                          transition: 'all 0.2s',
                          boxShadow: selectedOption === idx ? '0 4px 0 #1CB0F6' : '0 4px 0 var(--sidebar-border)',
                          transform: selectedOption === idx ? 'translateY(-2px)' : 'none'
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quiz Code Step */}
              {currentStep.type === 'quiz_code' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{currentStep.question}</h2>
                  <PythonPlayground 
                    initialCode={currentStep.initialCode || ""} 
                    solutionCode={currentStep.solutionCode}
                  />
                  {/* Note: User must run code in playground, but for lesson flow we just let them click check */}
                  <div style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>
                    * 코드를 작성하고 실습해본 뒤 하단의 '확인' 버튼을 누르세요.
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      </div>

      {/* Bottom Action Bar */}
      <div style={{ 
        borderTop: '2px solid var(--sidebar-border)', 
        padding: '1.5rem',
        backgroundColor: isChecking ? (isCorrect ? '#D7FFB8' : '#FFDFDF') : 'transparent',
        transition: 'background-color 0.2s',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <div style={{ width: '100%', maxWidth: '800px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          <div style={{ flex: 1 }}>
            {isChecking && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ color: isCorrect ? '#58A700' : '#EA2B2B', fontWeight: 'bold', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ 
                    width: '32px', height: '32px', borderRadius: '50%', 
                    backgroundColor: isCorrect ? '#58A700' : '#EA2B2B', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' 
                  }}>
                    {isCorrect ? '✓' : '✕'}
                  </div>
                  {isCorrect ? '정답입니다!' : '틀렸습니다. 다시 시도해보세요.'}
                </div>
                {currentStep.explanation && (
                  <div style={{ color: isCorrect ? '#58A700' : '#EA2B2B', fontSize: '1.1rem', opacity: 0.9 }}>
                    {currentStep.explanation}
                  </div>
                )}
              </div>
            )}
          </div>

          <button 
            onClick={handleAction}
            disabled={currentStep?.type === 'quiz_choice' && selectedOption === null && !isChecking}
            style={{
              padding: '0.75rem 2rem',
              borderRadius: '1rem',
              border: 'none',
              fontSize: '1.25rem',
              fontWeight: 'bold',
              cursor: (currentStep?.type === 'quiz_choice' && selectedOption === null && !isChecking) ? 'not-allowed' : 'pointer',
              color: 'white',
              backgroundColor: isChecking ? (isCorrect ? '#58A700' : '#EA2B2B') : ((currentStep?.type === 'quiz_choice' && selectedOption === null) ? '#E5E5E5' : '#1CB0F6'),
              boxShadow: `0 4px 0 ${isChecking ? (isCorrect ? '#58A700' : '#EA2B2B') : ((currentStep?.type === 'quiz_choice' && selectedOption === null) ? '#CECECE' : '#1899D6')}`,
              transform: 'translateY(0)',
              transition: 'all 0.1s'
            }}
            onMouseDown={(e) => {
              if (currentStep?.type === 'quiz_choice' && selectedOption === null && !isChecking) return;
              e.currentTarget.style.transform = 'translateY(4px)';
              e.currentTarget.style.boxShadow = '0 0 0 transparent';
            }}
            onMouseUp={(e) => {
              if (currentStep?.type === 'quiz_choice' && selectedOption === null && !isChecking) return;
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = `0 4px 0 ${isChecking ? (isCorrect ? '#58A700' : '#EA2B2B') : '#1899D6'}`;
            }}
          >
            {isFinished ? '완료하기' : (isChecking ? (isCorrect ? '계속하기' : '알겠어요') : '확인')}
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
