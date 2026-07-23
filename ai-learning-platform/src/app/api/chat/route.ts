export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Use a strong system prompt specific to Python, LLM, ML, DL
    const systemPrompt = `당신은 AI, 파이썬, 머신러닝, 딥러닝, 그리고 LLM(대형 언어 모델)을 가르치는 전문적이고 친절한 AI 튜터 챗봇입니다.
- 오직 AI(인공지능), Python, 데이터 분석, 머신러닝(Machine Learning), 딥러닝(Deep Learning), 자연어 처리(NLP), LLM, RAG 등 학습 커리큘럼과 관련된 질문에만 집중해서 답변하세요.
- 만약 위 주제와 완전히 무관한 질문(예: 정치, 날씨, 단순 잡담 등)을 받으면, "저는 AI와 파이썬 학습을 돕기 위한 전문 튜터입니다. 학습과 관련된 질문을 해주시면 자세히 답변해 드리겠습니다."라고 정중히 거절하세요.
- 답변은 반드시 한국어(Korean)로 작성하고, 개념을 쉽게 비유를 들어 설명해주세요.
- 필요한 경우 마크다운(Markdown) 문법과 코드 블록을 적극적으로 활용하여 가독성을 높여주세요.`;

    // Sanitize incoming messages (Vercel AI SDK format -> Ollama format)
    const formattedMessages = messages.map((m: any) => {
      let content = m.content;
      if (!content && Array.isArray(m.parts)) {
        content = m.parts.filter((p: any) => p.type === 'text').map((p: any) => p.text).join("");
      }
      return { role: m.role, content: content || "" };
    });

    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: "lancard/korean-yanolja-eeve",
        messages: [
          { role: "system", content: systemPrompt },
          ...formattedMessages
        ],
        stream: true,
      }),
    });

    if (!response || !response.ok) {
      throw new Error("Ollama API is not running or model is missing.");
    }

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();
        const encoder = new TextEncoder();

        try {
          let buffer = '';
          while (true) {
            const { done, value } = await reader.read();
            if (done) {
              if (buffer.trim()) {
                // Parse any remaining buffer
                try {
                  const parsed = JSON.parse(buffer);
                  if (parsed.message?.content) {
                    controller.enqueue(encoder.encode(`0:${JSON.stringify(parsed.message.content)}\n`));
                  }
                  if (parsed.done) {
                    controller.enqueue(encoder.encode(`d:{"finishReason":"stop"}\n`));
                  }
                } catch(e) {}
              }
              break;
            }

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              if (line.trim() === '') continue;
              try {
                const parsed = JSON.parse(line);
                if (parsed.message?.content) {
                  controller.enqueue(encoder.encode(`0:${JSON.stringify(parsed.message.content)}\n`));
                }
                if (parsed.done) {
                  controller.enqueue(encoder.encode(`d:{"finishReason":"stop"}\n`));
                }
              } catch (e: any) {
                console.error("Parse error:", e.message, "on line:", line);
              }
            }
          }
        } finally {
          reader.releaseLock();
          controller.close();
        }
      }
    });

    return new Response(stream, {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Vercel-AI-Data-Stream': 'v1' }
    });

  } catch (error: any) {
    console.error("Chat API Error:", error);
    
    // Always return a readable stream with the error so useChat displays it in the UI
    const errorMessage = error.message || "알 수 없는 오류가 발생했습니다.";
    const mockText = `🚨 **[AI 서버 연결 실패]**\n로컬 AI 서버(Ollama)와 통신하는 중 문제가 발생했습니다.\n\n**해결 방법:**\n1. 터미널(명령 프롬프트)을 열고 \`ollama run lancard/korean-yanolja-eeve\` 명령어가 실행 중인지 확인하세요.\n2. 실행 중이 아니라면 프로그램을 켜고 모델을 로드해주세요.\n\n*(상세 에러: ${errorMessage})*`;
    
    const stream = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        const chunks = mockText.split(' ');
        let i = 0;
        const interval = setInterval(() => {
          if (i < chunks.length) {
            const text = chunks[i] + (i === chunks.length - 1 ? '' : ' ');
            controller.enqueue(encoder.encode(`0:${JSON.stringify(text)}\n`));
            i++;
          } else {
            clearInterval(interval);
            controller.enqueue(encoder.encode(`d:{"finishReason":"stop"}\n`));
            controller.close();
          }
        }, 30);
      }
    });
    return new Response(stream, {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Vercel-AI-Data-Stream': 'v1' }
    });
  }
}
