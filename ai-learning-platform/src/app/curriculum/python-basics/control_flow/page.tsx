"use client";

import { useState } from "react";
import { LessonPlayer } from "@/components/lesson-player";
import { QuizTabs } from "@/components/quiz-tabs";

export default function ControlFlowLesson() {
  const [selectedOpt1, setSelectedOpt1] = useState("");

  const steps = [
    {
      type: "theory" as const,
      title: "갈림길에서 선택하기 (조건문)",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>프로그램이 생각하고 결정을 내리게 하려면 <b>조건문 (if)</b>을 사용합니다.</p>
          <div style={{ backgroundColor: 'var(--sidebar-bg)', padding: '1rem', borderRadius: '1rem', marginTop: '1rem' }}>
            <code style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>if score {">"} 80:</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>&nbsp;&nbsp;&nbsp;&nbsp;print("합격!")</code>
          </div>
          <p style={{ marginTop: '1rem', color: '#FF4B4B', fontWeight: 'bold' }}>주의: 파이썬은 들여쓰기(띄어쓰기 4칸)로 영역을 구분합니다!</p>
        </div>
      )
    },
    {
      type: "quiz_choice" as const,
      title: "조건문 종합 퀴즈 & 실습",
      content: (
        <QuizTabs 
          questionText="파이썬에서 '만약 ~라면'을 뜻하는 키워드는 무엇일까요?"
          options={[
            { id: 'opt1', text: 'if' },
            { id: 'opt2', text: 'else' },
            { id: 'opt3', text: 'when' }
          ]}
          selectedOptionId={selectedOpt1}
          onOptionSelect={setSelectedOpt1}
          codeInstruction={'아래 편집기에서 `score = 90` 일 때, 점수가 80점 이상이면 `"합격"`을 출력하도록 `if`문을 완성하세요!'}
          initialCode={'score = 90\n# 아래에 if 문을 작성하세요\n'}
        />
      ),
      checkAnswer: () => selectedOpt1 === 'opt1'
    }
  ];

  return <LessonPlayer unitId="python-basics" lessonId="control_flow" steps={steps} />;
}
