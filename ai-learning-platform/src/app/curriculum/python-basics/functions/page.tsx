"use client";

import { useState } from "react";
import { LessonPlayer } from "@/components/lesson-player";
import { QuizTabs } from "@/components/quiz-tabs";

export default function FunctionsLesson() {
  const [selectedOpt1, setSelectedOpt1] = useState("");

  const steps = [
    {
      type: "theory" as const,
      title: "마법의 자판기 (함수)",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>자판기에 동전을 넣으면 음료수가 나오는 것처럼, 입력을 주면 결과를 돌려주는 마법의 상자를 <b>함수 (Function)</b>라고 부릅니다.</p>
          <div style={{ backgroundColor: 'var(--sidebar-bg)', padding: '1rem', borderRadius: '1rem', marginTop: '1rem' }}>
            <code style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>def greet(name):</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>&nbsp;&nbsp;&nbsp;&nbsp;print("Hello, " + name)</code>
          </div>
          <p style={{ marginTop: '1rem' }}><code>def</code>는 Define(정의하다)의 약자입니다!</p>
        </div>
      )
    },
    {
      type: "quiz_choice" as const,
      title: "함수 종합 퀴즈 & 실습",
      content: (
        <QuizTabs 
          questionText="파이썬에서 함수를 새롭게 정의할 때 사용하는 키워드는 무엇일까요?"
          options={[
            { id: 'opt1', text: 'function' },
            { id: 'opt2', text: 'def' },
            { id: 'opt3', text: 'make' }
          ]}
          selectedOptionId={selectedOpt1}
          onOptionSelect={setSelectedOpt1}
          codeInstruction={'아래 편집기에서 `say_hello()` 라는 함수를 만들어 `"안녕 망고!"`를 출력하도록 하고, 함수를 실행해보세요!'}
          initialCode={'# 아래에 def say_hello(): 를 작성하세요\n'}
        />
      ),
      checkAnswer: () => selectedOpt1 === 'opt2'
    }
  ];

  return <LessonPlayer unitId="python-basics" lessonId="functions" steps={steps} />;
}
