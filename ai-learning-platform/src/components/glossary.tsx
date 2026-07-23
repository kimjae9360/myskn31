"use client";

import { useState, useEffect } from "react";
import { BookMarked, ChevronDown, ChevronUp, Tag, Code2 } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

interface GlossaryTerm {
  term: string;
  type?: "concept" | "function" | "class" | "package" | "model" | "keyword";
  description?: string;
  definition?: string;
  example?: string;
}

interface GlossaryProps {
  terms: GlossaryTerm[];
}

const TYPE_META: Record<string, { label: string; color: string; bg: string }> = {
  concept:  { label: "개념",    color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
  function: { label: "함수",    color: "#10b981", bg: "rgba(16,185,129,0.12)" },
  class:    { label: "클래스",  color: "#8b5cf6", bg: "rgba(139,92,246,0.12)" },
  package:  { label: "패키지",  color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  model:    { label: "모델",    color: "#ec4899", bg: "rgba(236,72,153,0.12)" },
  keyword:  { label: "키워드",  color: "#06b6d4", bg: "rgba(6,182,212,0.12)" },
};

function GlossaryItem({ term, type = "concept", description, definition, example }: GlossaryTerm) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  
  const meta = TYPE_META[type] || TYPE_META.concept;

  return (
    <div style={{
      border: `1px solid ${meta.color}55`,
      borderRadius: "0.6rem",
      overflow: "hidden",
      background: "var(--card-bg)",
      transition: "box-shadow 0.2s",
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.75rem 1.1rem",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          gap: "0.75rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flex: 1, minWidth: 0 }}>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "0.2rem 0.55rem",
            borderRadius: "0.3rem",
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.03em",
            color: meta.color,
            background: meta.bg,
            flexShrink: 0,
          }}>
            {meta.label}
          </span>
          <code style={{
            fontSize: "1rem",
            fontWeight: 700,
            color: "var(--foreground)",
            fontFamily: '"Consolas", "Fira Code", monospace',
            background: "var(--accent)",
            padding: "0.15rem 0.5rem",
            borderRadius: "0.3rem",
            whiteSpace: "nowrap",
          }}>
            {term}
          </code>
        </div>
        {open ? <ChevronUp size={18} style={{ color: "var(--muted-foreground)", flexShrink: 0 }} />
              : <ChevronDown size={18} style={{ color: "var(--muted-foreground)", flexShrink: 0 }} />}
      </button>

      {open && (
        <div style={{
          borderTop: `1px solid ${meta.color}33`,
          padding: "0.85rem 1.1rem",
          animation: "slideDown 0.25s ease-out",
        }}>
          <p style={{
            margin: "0 0 0.75rem 0",
            fontSize: "1rem",
            lineHeight: 1.7,
            color: "var(--foreground)",
          }}>
            {description || definition}
          </p>
          {example && (
            <div style={{ borderRadius: "0.4rem", overflow: "hidden" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.3rem 0.85rem",
                background: "#2d2d2d",
                fontSize: "0.75rem",
                color: "#9cdcfe",
                fontWeight: 600,
              }}>
                <Code2 size={12} />
                사용 예시
              </div>
              {mounted ? (
                <SyntaxHighlighter
                  language="python"
                  style={vscDarkPlus}
                  customStyle={{
                    margin: 0,
                    fontSize: "0.875rem",
                    padding: "0.75rem 1rem",
                    background: "#1e1e1e",
                    lineHeight: "1.6",
                    borderRadius: "0 0 0.4rem 0.4rem",
                  }}
                >
                  {example}
                </SyntaxHighlighter>
              ) : (
                <pre style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  padding: "0.75rem 1rem",
                  background: "#1e1e1e",
                  color: "#d4d4d4",
                  lineHeight: "1.6",
                  borderRadius: "0 0 0.4rem 0.4rem",
                  overflowX: "auto"
                }}>
                  <code>{example}</code>
                </pre>
              )}
            </div>
          )}
        </div>
      )}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}

export function Glossary({ terms }: GlossaryProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const types = ["all", ...Array.from(new Set(terms.map(t => t.type || "concept")))];

  const filtered = activeFilter === "all" ? terms : terms.filter(t => (t.type || "concept") === activeFilter);

  return (
    <div style={{
      marginTop: "2.5rem",
      border: "1px solid var(--sidebar-border)",
      borderRadius: "1rem",
      overflow: "hidden",
      background: "var(--card-bg)",
    }}>
      {/* Header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "0.6rem",
        padding: "1rem 1.5rem",
        background: "linear-gradient(90deg, rgba(59,130,246,0.15), rgba(139,92,246,0.1))",
        borderBottom: "1px solid var(--sidebar-border)",
      }}>
        <BookMarked size={20} style={{ color: "#3b82f6" }} />
        <span style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--foreground)" }}>
          📚 핵심 용어 & 함수 사전
        </span>
        <span style={{
          marginLeft: "auto",
          background: "#3b82f6",
          color: "#fff",
          borderRadius: "2rem",
          padding: "0.15rem 0.65rem",
          fontSize: "0.8rem",
          fontWeight: 700,
        }}>
          {terms.length}개
        </span>
      </div>

      {/* Filter tabs */}
      {types.length > 2 && (
        <div style={{
          display: "flex",
          gap: "0.4rem",
          padding: "0.65rem 1.5rem",
          borderBottom: "1px solid var(--sidebar-border)",
          flexWrap: "wrap",
          background: "var(--accent)",
        }}>
          {types.map(t => {
            const meta = t === "all" ? { label: "전체", color: "#6b7280", bg: "rgba(107,114,128,0.12)" }
                                     : (TYPE_META[t] || TYPE_META.concept);
            const isActive = activeFilter === t;
            return (
              <button
                key={t}
                onClick={() => setActiveFilter(t)}
                style={{
                  padding: "0.25rem 0.75rem",
                  borderRadius: "2rem",
                  border: `1.5px solid ${isActive ? meta.color : "var(--sidebar-border)"}`,
                  background: isActive ? meta.bg : "transparent",
                  color: isActive ? meta.color : "var(--foreground)",
                  fontSize: "0.82rem",
                  fontWeight: isActive ? 700 : 400,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {meta.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Terms list */}
      <div style={{
        padding: "1.25rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.65rem",
      }}>
        {filtered.length === 0 ? (
          <p style={{ color: "var(--muted-foreground)", textAlign: "center", padding: "2rem" }}>
            해당 유형의 용어가 없습니다.
          </p>
        ) : filtered.map((term, i) => (
          <GlossaryItem key={i} {...term} />
        ))}
      </div>
    </div>
  );
}
