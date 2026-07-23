"use client";

import React, { useRef, useState } from "react";
import { TerminalSquare, Check } from "lucide-react";
import { usePlaygroundStore } from "@/store/playground-store";

export function CustomPre(props: any) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const openWithCode = usePlaygroundStore((state) => state.openWithCode);

  const handleSendToPlayground = () => {
    if (preRef.current) {
      // pre 안의 code 태그에서 실제 텍스트 내용 추출
      const codeElement = preRef.current.querySelector('code');
      const text = codeElement ? codeElement.textContent : preRef.current.textContent;
      
      openWithCode(text || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // MDX가 내려주는 className을 확인하여 언어를 알아냄 (예: className="language-python")
  const child = React.Children.toArray(props.children)[0];
  const className = React.isValidElement(child) ? (child.props as any).className || "" : "";
  const isPython = className.includes("language-python");

  return (
    <div style={{ position: "relative", marginBottom: "1.5rem" }} className="mdx-code-block">
      {isPython && (
        <button
          onClick={handleSendToPlayground}
          style={{
            position: "absolute",
            top: "0.5rem",
            right: "0.5rem",
            padding: "0.4rem 0.75rem",
            backgroundColor: copied ? "var(--success)" : "rgba(255,255,255,0.1)",
            color: "#fff",
            border: "none",
            borderRadius: "0.375rem",
            fontSize: "0.75rem",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.3rem",
            backdropFilter: "blur(4px)",
            transition: "all 0.2s",
            zIndex: 10
          }}
          title="이 코드를 실습실로 복사하여 실행합니다"
          onMouseOver={(e) => {
            if(!copied) e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)";
          }}
          onMouseOut={(e) => {
            if(!copied) e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
          }}
        >
          {copied ? <Check size={14} /> : <TerminalSquare size={14} />}
          {copied ? "복사됨!" : "실습실로 보내기"}
        </button>
      )}
      <pre ref={preRef} {...props} />
    </div>
  );
}
