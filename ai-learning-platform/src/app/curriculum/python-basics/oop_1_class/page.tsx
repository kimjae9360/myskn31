"use client";

import { useState } from "react";
import { LessonPlayer } from "@/components/lesson-player";
import { QuizTabs } from "@/components/quiz-tabs";

export default function OOPLesson() {
  const [selectedOpt1, setSelectedOpt1] = useState("");

  const steps = [
    {
      type: "theory" as const,
      title: "붕어빵과 붕어빵 틀 (클래스와 객체)",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>똑같이 생긴 붕어빵을 수십 개 만들려면 어떻게 해야 할까요? <b>붕어빵 틀</b>이 필요합니다.</p>
          <p>파이썬에서는 <b>클래스(Class)</b>가 틀 역할을 하고, 이 틀로 찍어낸 것을 <b>객체(Object)</b>라고 부릅니다.</p>
          <div style={{ backgroundColor: 'var(--sidebar-bg)', padding: '1rem', borderRadius: '1rem', marginTop: '1rem' }}>
            <code style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>class Dog:</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>&nbsp;&nbsp;&nbsp;&nbsp;def bark(self):</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("멍멍!")</code>
          </div>
        </div>
      )
    },
    {
      type: "quiz_choice" as const,
      title: "클래스 종합 퀴즈 & 실습",
      content: (
        <QuizTabs 
          questionText="붕어빵을 찍어내는 '틀' 역할을 하는 파이썬의 키워드는 무엇일까요?"
          options={[
            { id: 'opt1', text: 'def' },
            { id: 'opt2', text: 'class' },
            { id: 'opt3', text: 'object' }
          ]}
          selectedOptionId={selectedOpt1}
          onOptionSelect={setSelectedOpt1}
          codeInstruction={'아래 편집기에서 `Dog` 클래스로 강아지 객체를 만들고, `bark()`를 실행시켜 보세요!'}
          initialCode={'class Dog:\n    def bark(self):\n        print("멍멍!")\n\n# 아래에 객체를 생성하고 bark()를 호출하세요\n'}
        />
      ),
      checkAnswer: () => selectedOpt1 === 'opt2'
    }
  ];

  return <LessonPlayer unitId="python-basics" lessonId="oop" steps={steps} />;
}
