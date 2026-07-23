"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MessageCircle, Minus, Send, Bot, User, Loader2, X } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export function AITutorChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Scroll to bottom whenever messages update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Alert badge when chat is minimized and new answer arrives
  useEffect(() => {
    if (!isOpen && !isLoading && messages.length > 0 && messages[messages.length - 1].role === "assistant") {
      setHasNewMessage(true);
    }
  }, [isLoading, isOpen, messages]);

  const handleOpen = () => {
    setIsOpen(true);
    setHasNewMessage(false);
  };

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    // Placeholder for assistant reply
    const assistantId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: assistantId, role: "assistant", content: "" }]);

    try {
      const controller = new AbortController();
      abortRef.current = controller;

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        throw new Error(`API Error: ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;

          // Vercel AI Data Stream format: "0:\"some text\""
          if (line.startsWith("0:")) {
            try {
              const jsonStr = line.slice(2); // remove "0:"
              const chunk = JSON.parse(jsonStr); // parse the JSON string value
              if (typeof chunk === "string") {
                fullText += chunk;
                setMessages(prev =>
                  prev.map(m => m.id === assistantId ? { ...m, content: fullText } : m)
                );
              }
            } catch {
              // ignore malformed lines
            }
          }
        }
      }

    } catch (err: any) {
      if (err.name !== "AbortError") {
        setMessages(prev =>
          prev.map(m =>
            m.id === assistantId
              ? { ...m, content: "🚨 AI 서버에 연결할 수 없습니다. Ollama가 실행 중인지 확인해주세요." }
              : m
          )
        );
      }
    } finally {
      setIsLoading(false);
      abortRef.current = null;
    }
  }, [isLoading, messages]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          width: '4rem',
          height: '4rem',
          borderRadius: '50%',
          backgroundColor: 'var(--primary)',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          zIndex: 50,
          transition: 'all 0.2s',
          overflow: 'hidden'
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {isOpen ? <X size={28} /> : (
          <img 
            src="/mascot.png" 
            alt="CodeMango Mascot" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
        {/* Notification Dot */}
        {(!isOpen && messages.length > 1 && hasNewMessage) && (
          <span style={{
            position: "absolute",
            top: "2px",
            right: "2px",
            width: "12px",
            height: "12px",
            background: hasNewMessage ? "#22c55e" : "#ef4444", // 녹색(완료) vs 빨간색(로딩)
            borderRadius: "50%",
            border: "2px solid var(--background)",
            animation: (isLoading || hasNewMessage) ? "badgePulse 1s ease-in-out infinite" : "none",
          }} />
        )}
      </button>

      {/* Chat Window */}
      <div
        className="chat-widget-container"
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          width: "380px",
          height: "550px",
          background: "var(--card-bg)",
          border: "1px solid var(--sidebar-border)",
          borderRadius: "1rem",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
          display: isOpen ? "flex" : "none",
          flexDirection: "column",
          zIndex: 50,
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "1rem",
            background: "var(--accent)",
            borderBottom: "1px solid var(--sidebar-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Bot size={20} color="var(--primary)" />
            <span style={{ fontWeight: 600 }}>AI Tutor</span>
            {isLoading && (
              <span style={{ fontSize: "0.75rem", color: "var(--primary)", animation: "blink 1s step-start infinite" }}>
                ● 생성 중...
              </span>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            title="최소화"
            style={{
              background: "transparent",
              border: "none",
              color: "var(--muted-foreground)",
              cursor: "pointer",
            }}
          >
            <Minus size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div
          ref={scrollRef}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            background: "var(--background)",
          }}
        >
          {messages.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                color: "var(--muted-foreground)",
                marginTop: "2rem",
                fontSize: "0.9rem",
              }}
            >
              <Bot size={40} style={{ margin: "0 auto 1rem", opacity: 0.5 }} />
              <p>안녕하세요! 무엇이든 물어보세요.</p>
              <p>LLM, LangChain, RAG 에 대해 도와드릴 수 있습니다.</p>
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  flexDirection: m.role === "user" ? "row-reverse" : "row",
                }}
              >
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: m.role === "user" ? "var(--primary)" : "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: m.role === "user" ? "#fff" : "var(--foreground)",
                    flexShrink: 0,
                  }}
                >
                  {m.role === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div
                  style={{
                    background: m.role === "user" ? "var(--primary)" : "var(--card-bg)",
                    color: m.role === "user" ? "#fff" : "var(--foreground)",
                    padding: "0.75rem 1rem",
                    borderRadius: "1rem",
                    borderTopRightRadius: m.role === "user" ? "0" : "1rem",
                    borderTopLeftRadius: m.role === "user" ? "1rem" : "0",
                    maxWidth: "80%",
                    fontSize: "0.9rem",
                    lineHeight: "1.5",
                    border: m.role === "user" ? "none" : "1px solid var(--sidebar-border)",
                    minHeight: m.role === "assistant" && !m.content ? "2rem" : undefined,
                  }}
                  className={m.role === "assistant" ? "markdown-body-chat" : ""}
                >
                  {m.role === "user" ? (
                    m.content
                  ) : m.content ? (
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  ) : (
                    <Loader2 size={16} className="animate-spin" />
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input Area */}
        <div
          style={{
            padding: "1rem",
            background: "var(--card-bg)",
            borderTop: "1px solid var(--sidebar-border)",
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              gap: "0.5rem",
              background: "var(--background)",
              padding: "0.25rem",
              borderRadius: "2rem",
              border: "1px solid var(--sidebar-border)",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="질문을 입력하세요..."
              disabled={isLoading}
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                padding: "0.5rem 1rem",
                color: "var(--foreground)",
                fontSize: "0.9rem",
              }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: input.trim() && !isLoading ? "var(--primary)" : "var(--accent)",
                color: input.trim() && !isLoading ? "#fff" : "var(--muted-foreground)",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: input.trim() && !isLoading ? "pointer" : "default",
                transition: "background 0.2s",
              }}
            >
              <Send size={16} style={{ marginLeft: "-2px" }} />
            </button>
          </form>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .markdown-body-chat p { margin: 0 0 0.5rem 0; }
        .markdown-body-chat p:last-child { margin: 0; }
        .markdown-body-chat code { background: rgba(127,127,127,0.2); padding: 0.1rem 0.3rem; border-radius: 0.2rem; font-family: monospace; }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes badgePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      ` }} />
    </>
  );
}
