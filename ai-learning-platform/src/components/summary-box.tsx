"use client";

import { useState, useEffect } from "react";
import { Lightbulb, Code2 } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

interface SummaryPoint {
  text: string;
  code?: string; // optional inline code snippet
}

interface SummaryBoxProps {
  title: string;
  points: (string | SummaryPoint)[];
}

export function SummaryBox({ title, points }: SummaryBoxProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="summary-box" style={{
      background: 'linear-gradient(135deg, var(--accent) 0%, rgba(59, 130, 246, 0.08) 100%)',
      borderLeft: '4px solid var(--primary)',
      padding: '1.75rem',
      borderRadius: '0 0.75rem 0.75rem 0',
      marginTop: '2rem',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        fontWeight: 700,
        fontSize: '1.25rem',
        color: 'var(--primary)',
        marginBottom: '1.25rem',
        borderBottom: '1px solid rgba(59,130,246,0.25)',
        paddingBottom: '0.75rem'
      }}>
        <Lightbulb size={22} fill="currentColor" />
        {title}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {points.map((point, index) => {
          const isObj = typeof point === 'object';
          const text = isObj ? (point as SummaryPoint).text : (point as string);
          const code = isObj ? (point as SummaryPoint).code : undefined;
          return (
            <div key={index} style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--card-border)',
              borderRadius: '0.5rem',
              overflow: 'hidden'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                padding: '0.9rem 1.1rem',
              }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '1.6rem',
                  height: '1.6rem',
                  borderRadius: '50%',
                  background: 'var(--primary)',
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  flexShrink: 0,
                  marginTop: '0.1rem'
                }}>
                  {index + 1}
                </span>
                <span style={{ fontSize: '1.05rem', lineHeight: 1.65, color: 'var(--foreground)' }}>
                  {text}
                </span>
              </div>
              {code && (
                <div style={{ borderTop: '1px solid var(--card-border)' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.4rem 1rem',
                    background: '#2d2d2d',
                    fontSize: '0.78rem',
                    color: '#9cdcfe',
                    fontWeight: 600
                  }}>
                    <Code2 size={13} />
                    핵심 코드 예시
                  </div>
                  {mounted ? (
                    <SyntaxHighlighter
                      language="python"
                      style={vscDarkPlus}
                      customStyle={{
                        margin: 0,
                        fontSize: '0.88rem',
                        lineHeight: '1.55',
                        padding: '0.85rem 1rem',
                        background: '#1e1e1e',
                        borderRadius: '0 0 0.5rem 0.5rem'
                      }}
                    >
                      {code}
                    </SyntaxHighlighter>
                  ) : (
                    <pre style={{
                      margin: 0,
                      fontSize: '0.88rem',
                      lineHeight: '1.55',
                      padding: '0.85rem 1rem',
                      background: '#1e1e1e',
                      color: '#d4d4d4',
                      borderRadius: '0 0 0.5rem 0.5rem',
                      overflowX: 'auto'
                    }}>
                      <code>{code}</code>
                    </pre>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
