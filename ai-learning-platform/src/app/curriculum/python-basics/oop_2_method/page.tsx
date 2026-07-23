"use client";

import { useState } from "react";
import { LessonPlayer } from "@/components/lesson-player";
import { QuizTabs } from "@/components/quiz-tabs";

export default function OOPMethodLesson() {
  const [selectedOpt1, setSelectedOpt1] = useState("");

  const steps = [
    {
      type: "theory" as const,
      title: "붕어빵에 기능 달기 (메서드)",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>틀로 찍어낸 붕어빵(객체)이 말도 하고 행동도 할 수 있다면 어떨까요?</p>
          <p>객체 안에서 동작하는 함수를 우리는 <b>메서드(Method)</b>라고 부릅니다.</p>
          <div style={{ backgroundColor: 'var(--sidebar-bg)', padding: '1rem', borderRadius: '1rem', marginTop: '1rem' }}>
            <code style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>class Dog:</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>&nbsp;&nbsp;&nbsp;&nbsp;def bark(self): # 이것이 메서드!</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("멍멍!")</code>
          </div>
        </div>
      )
    },
    {
      type: "theory" as const,
      title: "알쏭달쏭한 self",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>메서드의 괄호 안에는 항상 <code>self</code>라는 단어가 들어갑니다.</p>
          <p><code>self</code>는 <b>"나 자신"</b>을 가리킵니다. 강아지가 멍멍 짖을 때 "내가 짖는다"라고 알려주는 역할이죠!</p>
        </div>
      )
    },
    {
      type: "quiz_choice" as const,
      title: "메서드 종합 퀴즈 & 실습",
      content: (
        <QuizTabs 
          questionText="클래스 내부에 만들어진 함수를 부르는 특별한 이름은 무엇일까요?"
          options={[
            { id: 'opt1', text: '클래스 함수' },
            { id: 'opt2', text: '메서드 (Method)' },
            { id: 'opt3', text: '동작 함수' }
          ]}
          selectedOptionId={selectedOpt1}
          onOptionSelect={setSelectedOpt1}
          codeInstruction={'아래 편집기에서 `Cat` 클래스를 만들고, `"야옹!"` 하고 우는 `meow(self)` 메서드를 완성하세요!'}
          initialCode={'class Cat:\n    # 여기에 meow 메서드를 작성하세요!\n\n\nmy_cat = Cat()\nmy_cat.meow()\n'}
        />
      ),
      checkAnswer: () => selectedOpt1 === 'opt2'
    }
  ];

  return <LessonPlayer unitId="python-basics" lessonId="oop_2_method" steps={steps} />;
}
