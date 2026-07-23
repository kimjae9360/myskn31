"use client";

import { LessonPlayer } from "@/components/lesson-player";

export default function ListIntroPage() {
  const steps = [
    {
      type: "theory",
      content: `
# 📦 리스트(List)란 무엇일까요?
지금까지 우리는 변수에 **단 하나의 값**만 저장했습니다.
하지만 만약 학생 30명의 시험 점수를 저장해야 한다면 어떨까요?
변수 30개를 일일이 만들어야 할까요? 😱

이럴 때 구세주처럼 등장하는 것이 바로 **리스트(List)**입니다!
리스트는 **여러 개의 데이터를 순서대로 담을 수 있는 상자**입니다.
      `,
    },
    {
      type: "quiz_choice",
      question: "다음 중 리스트가 필요한 상황으로 가장 알맞은 것은?",
      options: [
        "나의 올해 나이 1개를 저장할 때",
        "우리 반 학생 30명의 수학 점수를 모두 저장할 때",
        "오늘의 요일 이름 1개를 저장할 때"
      ],
      answer: 1,
      explanation: "리스트는 여러 개의 관련된 데이터를 한꺼번에 저장하고 관리할 때 유용합니다.",
    },
    {
      type: "theory",
      content: `
# 🛠️ 리스트 만드는 방법
리스트를 만드는 방법은 아주 간단합니다!
**대괄호 \`[ ]\`** 안에 데이터들을 **쉼표 \`,\`**로 구분해서 넣어주기만 하면 됩니다.

\`\`\`python
# 과일 이름이 담긴 리스트
fruits = ["사과", "바나나", "오렌지"]

# 학생들의 점수가 담긴 리스트
scores = [95, 80, 100, 75]
\`\`\`
어떤 데이터든 가리지 않고 다 담을 수 있답니다!
      `,
    },
    {
      type: "quiz_choice",
      question: "파이썬에서 리스트를 만들 때 사용하는 기호는 무엇인가요?",
      options: [
        "( ) 소괄호",
        "{ } 중괄호",
        "[ ] 대괄호"
      ],
      answer: 2,
      explanation: "파이썬 리스트는 대괄호 [ ] 를 사용하여 생성합니다.",
    },
    {
      type: "quiz_code",
      question: "세 개의 좋아하는 색상을 문자열로 가지는 'colors' 리스트를 만들어보세요.",
      initialCode: "colors = \nprint(colors)",
      solutionCode: "colors = ['빨강', '파랑', '초록']\nprint(colors)",
      explanation: "대괄호를 열고 쉼표로 문자열을 구분해서 넣으면 리스트가 완성됩니다."
    },
    {
      type: "theory",
      content: `
# 🔄 섞어 찌개 리스트!
리스트의 정말 강력한 점은 **서로 다른 형태(자료형)의 데이터도 한 번에 담을 수 있다**는 것입니다!

숫자, 문자열, 심지어 다른 리스트까지 모두 한 가족이 될 수 있어요.

\`\`\`python
# 섞어 찌개 리스트
mixed = [10, "안녕", 3.14, True]
print(mixed)
\`\`\`
정말 관대한 상자죠?
      `,
    },
    {
      type: "quiz_choice",
      question: "다음 중 파이썬 리스트에 대한 설명으로 틀린 것은?",
      options: [
        "하나의 리스트에는 같은 자료형의 데이터만 담아야 한다.",
        "리스트 안에 또 다른 리스트를 담을 수 있다.",
        "숫자와 문자열을 하나의 리스트에 함께 담을 수 있다."
      ],
      answer: 0,
      explanation: "파이썬 리스트는 숫자, 문자열, 불리언 등 서로 다른 자료형의 데이터를 모두 함께 담을 수 있습니다.",
    },
    {
      type: "quiz_code",
      question: "나이(숫자), 이름(문자열), 학생여부(True/False)를 순서대로 가지는 'my_info' 리스트를 만들어 출력해보세요.",
      initialCode: "my_info = \nprint(my_info)",
      solutionCode: "my_info = [20, '홍길동', True]\nprint(my_info)",
      explanation: "서로 다른 타입의 데이터라도 쉼표로만 구분해주면 에러 없이 잘 저장됩니다."
    }
  ];

  return <LessonPlayer lessonTitle="Unit 2: 리스트 정복 - 리스트 생성" steps={steps} />;
}