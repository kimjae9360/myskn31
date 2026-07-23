"use client";

import { useState } from "react";
import { LessonPlayer } from "@/components/lesson-player";
import { QuizTabs } from "@/components/quiz-tabs";

export default function OOPInheritanceLesson() {
  const [selectedOpt1, setSelectedOpt1] = useState("");

  const steps = [
    {
      type: "theory" as const,
      title: "능력 물려받기 (상속)",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>새로운 클래스를 만들 때, 처음부터 다 다시 만들어야 할까요?</p>
          <p>파이썬에서는 기존 클래스의 능력을 <b>그대로 물려받아(상속, Inheritance)</b> 편하게 쓸 수 있습니다!</p>
        </div>
      )
    },
    {
      type: "theory" as const,
      title: "상속하는 방법",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>클래스 이름 옆에 괄호를 치고, 물려받을 <b>부모 클래스 이름</b>을 쓰면 끝입니다.</p>
          <div style={{ backgroundColor: 'var(--sidebar-bg)', padding: '1rem', borderRadius: '1rem', marginTop: '1rem' }}>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>class Animal:</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>&nbsp;&nbsp;&nbsp;&nbsp;def sleep(self): print("쿨쿨...")</code><br/><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>class Dog(Animal):</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>&nbsp;&nbsp;&nbsp;&nbsp;def bark(self): print("멍멍!")</code>
          </div>
          <p style={{ marginTop: '1rem' }}>이제 강아지(Dog)는 <code>bark</code>도 할 수 있고 부모의 <code>sleep</code>도 할 수 있습니다!</p>
        </div>
      )
    },
    {
      type: "quiz_choice" as const,
      title: "상속 종합 퀴즈 & 실습",
      content: (
        <QuizTabs 
          questionText="`class Cat(Animal):` 코드가 의미하는 것은 무엇일까요?"
          options={[
            { id: 'opt1', text: '고양이는 동물을 싫어한다' },
            { id: 'opt2', text: 'Cat 클래스가 Animal 클래스의 능력을 물려받는다 (상속)' },
            { id: 'opt3', text: 'Animal 클래스가 Cat 클래스를 낳는다' }
          ]}
          selectedOptionId={selectedOpt1}
          onOptionSelect={setSelectedOpt1}
          codeInstruction={'아래 편집기에서 `Bird` 클래스가 `Animal` 클래스를 상속받도록 괄호 안을 채워주세요! 그리고 `eat()` 메서드를 사용해보세요.'}
          initialCode={'class Animal:\n    def eat(self):\n        print("냠냠!")\n\nclass Bird(       ):\n    def fly(self):\n        print("훨훨!")\n\n# 아래에 객체를 만들고 eat()을 실행해보세요\n'}
        />
      ),
      checkAnswer: () => selectedOpt1 === 'opt2'
    }
  ];

  return <LessonPlayer unitId="python-basics" lessonId="oop_3_inheritance" steps={steps} />;
}
