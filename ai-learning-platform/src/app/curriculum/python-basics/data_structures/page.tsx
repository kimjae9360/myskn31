"use client";

import { useState } from "react";
import { LessonPlayer } from "@/components/lesson-player";
import { QuizTabs } from "@/components/quiz-tabs";

export default function DataStructuresLesson() {
  const [selectedOpt1, setSelectedOpt1] = useState("");

  const steps = [
    {
      type: "theory" as const,
      title: "여러 상자 묶기 (리스트)",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>수많은 데이터를 상자 하나하나에 담으려면 이름표를 너무 많이 만들어야 합니다.</p>
          <p>그래서 파이썬에는 기차처럼 칸칸이 이어진 <b>리스트(List)</b>가 있습니다!</p>
          <div style={{ backgroundColor: 'var(--sidebar-bg)', padding: '1rem', borderRadius: '1rem', marginTop: '1rem' }}>
            <code style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>fruits = ["Mango", "Apple", "Banana"]</code>
          </div>
          <p style={{ marginTop: '1rem' }}>리스트는 대괄호 <code>[ ]</code> 를 사용하여 만듭니다.</p>
        </div>
      )
    },
    {
      type: "theory" as const,
      title: "리스트에서 꺼내기 (인덱싱)",
      content: (
        <div style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
          <p>리스트 기차에서 물건을 꺼내려면 어떻게 해야 할까요?</p>
          <p>각 칸에는 <b>인덱스(Index)</b>라는 번호가 붙어있습니다. 파이썬은 <b>0부터 숫자를 셉니다!</b></p>
          <div style={{ backgroundColor: 'var(--sidebar-bg)', padding: '1rem', borderRadius: '1rem', marginTop: '1rem' }}>
            <code style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>fruits = ["Mango", "Apple", "Banana"]</code><br/>
            <code style={{ fontSize: '1.25rem', color: 'var(--foreground)' }}>print(fruits[0]) # "Mango"가 출력됩니다!</code>
          </div>
        </div>
      )
    },
    {
      type: "quiz_choice" as const,
      title: "리스트 종합 퀴즈 & 실습",
      content: (
        <QuizTabs 
          questionText="리스트를 만들 때 사용하는 기호는 무엇일까요?"
          options={[
            { id: 'opt1', text: '( )' },
            { id: 'opt2', text: '{ }' },
            { id: 'opt3', text: '[ ]' }
          ]}
          selectedOptionId={selectedOpt1}
          onOptionSelect={setSelectedOpt1}
          codeInstruction={'아래 편집기에서 `my_list = [1, 2, 3]` 을 만들고, 첫 번째 원소(숫자 1)를 출력하는 `print()`문을 작성하세요!'}
          initialCode={'# 리스트를 만들고 인덱스를 사용해 출력해보세요!\n'}
        />
      ),
      checkAnswer: () => selectedOpt1 === 'opt3'
    }
  ];

  return <LessonPlayer unitId="python-basics" lessonId="data_structures" steps={steps} />;
}
