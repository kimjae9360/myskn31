"use client";

import { useState, useEffect, useRef } from "react";
import Script from "next/script";
import { Play, RefreshCw, HelpCircle, Terminal as TerminalIcon, CheckCircle2 } from "lucide-react";

declare global {
  interface Window {
    loadPyodide: (config: { indexURL: string }) => Promise<any>;
  }
}

interface PythonPlaygroundProps {
  initialCode?: string;
  solutionCode?: string;
  explanation?: string;
  missionTitle?: string;
  missionDescription?: string;
}

export function PythonPlayground({
  initialCode = "print('Hello, AI Learning Platform!')",
  solutionCode,
  explanation,
  missionTitle = "파이썬 실습 미션",
  missionDescription = "코드를 작성하고 실행 버튼을 눌러 결과를 확인하세요."
}: PythonPlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [isPyodideReady, setIsPyodideReady] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const pyodideRef = useRef<any>(null);

  const initPyodide = () => {
    if (window.loadPyodide && !pyodideRef.current) {
      (async () => {
        try {
          const pyodide = await window.loadPyodide({
            indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/",
          });
          
          await pyodide.runPythonAsync(`
import sys
import io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
          `);
          
          pyodideRef.current = pyodide;
          setIsPyodideReady(true);
        } catch (err) {
          console.error("Pyodide 로드 실패:", err);
        }
      })();
    }
  };

  const runCode = async () => {
    if (!pyodideRef.current || !code.trim()) return;
    
    setIsRunning(true);
    setOutput("");
    setShowExplanation(false);

    try {
      const pyodide = pyodideRef.current;
      
      await pyodide.runPythonAsync(`
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
      `);

      await pyodide.runPythonAsync(code);
      
      const stdout = await pyodide.runPythonAsync("sys.stdout.getvalue()");
      const stderr = await pyodide.runPythonAsync("sys.stderr.getvalue()");
      
      setOutput(stdout + stderr);
      
      if (explanation) {
        setTimeout(() => setShowExplanation(true), 500);
      }
    } catch (err: any) {
      setOutput(`올바르지 않으니 답을 제대로 기입해주세요.`);
    } finally {
      setIsRunning(false);
    }
  };

  const loadSolution = () => {
    if (solutionCode) {
      setCode(solutionCode);
      setShowHint(false);
    }
  };

  const handleFocus = () => {
    if (code === initialCode || code.includes('# 여기에 코드를 작성하세요') || code.includes('# 아래에 코드를 작성하세요')) {
      setCode('');
    }
  };

  return (
    <div style={{
      margin: '1.5rem 0',
      borderRadius: '0.75rem',
      overflow: 'hidden',
      border: '1px solid var(--sidebar-border)',
      background: 'var(--card-bg)',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
    }}>
      <Script 
        src="https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js" 
        onReady={initPyodide}
      />
      
      {/* Header */}
      <div style={{
        background: 'var(--accent)',
        padding: '0.75rem 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--sidebar-border)'
      }}>
        <div>
          <h4 style={{
            fontWeight: 'bold',
            color: 'var(--foreground)',
            margin: '0',
            fontSize: '0.875rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <TerminalIcon size={16} color="var(--primary)" />
            {missionTitle}
          </h4>
          <p style={{
            fontSize: '0.75rem',
            color: 'var(--foreground)',
            opacity: 0.7,
            margin: '0.25rem 0 0 0'
          }}>
            {missionDescription}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {solutionCode && (
            <button 
              onClick={() => setShowHint(!showHint)}
              style={{
                padding: '0.375rem 0.75rem',
                fontSize: '0.75rem',
                fontWeight: '600',
                borderRadius: '0.375rem',
                border: '1px solid var(--sidebar-border)',
                background: 'transparent',
                color: 'var(--foreground)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <HelpCircle size={14} />
              힌트
            </button>
          )}
          <button 
            onClick={runCode}
            disabled={!isPyodideReady || isRunning}
            style={{
              padding: '0.375rem 1rem',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              borderRadius: '0.375rem',
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              cursor: (!isPyodideReady || isRunning) ? 'not-allowed' : 'pointer',
              opacity: (!isPyodideReady || isRunning) ? 0.5 : 1,
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            {isRunning ? (
              <><RefreshCw size={14} /> 실행 중...</>
            ) : !isPyodideReady ? (
              <><RefreshCw size={14} /> 로딩 중...</>
            ) : (
              <><Play size={14} /> 실행하기</>
            )}
          </button>
        </div>
      </div>

      {/* 힌트 모달 */}
      {showHint && solutionCode && (
        <div style={{
          padding: '1rem',
          background: 'var(--glass-bg)',
          borderBottom: '1px solid var(--sidebar-border)',
          fontSize: '0.875rem'
        }}>
          <p style={{ fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>💡 정답 코드 힌트:</p>
          <pre style={{
            padding: '0.75rem',
            background: '#1e1e1e',
            borderRadius: '0.375rem',
            color: 'white',
            overflowX: 'auto',
            fontSize: '0.75rem',
            margin: '0'
          }}>
            {solutionCode}
          </pre>
          <button 
            onClick={loadSolution}
            style={{
              marginTop: '0.75rem',
              padding: '0.375rem 0.75rem',
              fontSize: '0.75rem',
              fontWeight: '600',
              borderRadius: '0.375rem',
              background: 'var(--foreground)',
              color: 'var(--background)',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            정답 코드 바로 적용하기
          </button>
        </div>
      )}

      {/* Code Editor */}
      <div style={{ position: 'relative' }}>
        <textarea
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            e.target.style.height = 'auto';
            e.target.style.height = e.target.scrollHeight + 'px';
          }}
          onFocus={handleFocus}
          spellCheck="false"
          style={{
            width: '100%',
            minHeight: '250px',
            padding: '1rem',
            background: '#1e1e1e',
            color: '#d4d4d4',
            fontFamily: 'var(--font-jetbrains-mono), Consolas, monospace',
            fontSize: '1rem',
            lineHeight: '1.5',
            border: 'none',
            outline: 'none',
            resize: 'none',
            overflow: 'hidden'
          }}
        />
      </div>

      {/* Terminal Output */}
      <div style={{ background: '#000000', padding: '1rem', borderTop: '1px solid #333' }}>
        <div style={{
          fontSize: '0.75rem',
          color: '#9ca3af',
          marginBottom: '0.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <TerminalIcon size={12} />
          터미널 출력결과
        </div>
        <pre style={{
          color: '#10b981',
          fontFamily: 'var(--font-jetbrains-mono), Consolas, monospace',
          fontSize: '0.875rem',
          whiteSpace: 'pre-wrap',
          minHeight: '60px',
          margin: '0',
          background: 'transparent',
          padding: '0',
          border: 'none',
          boxShadow: 'none'
        }}>
          {output || (isRunning ? "실행 중..." : "아직 실행된 결과가 없습니다.")}
        </pre>
      </div>

      {/* AI 해설 (실행 성공 시 표시) */}
      {showExplanation && explanation && (
        <div style={{
          padding: '1rem',
          background: 'rgba(59, 130, 246, 0.1)',
          borderTop: '1px solid var(--primary)',
          fontSize: '0.875rem'
        }}>
          <h5 style={{
            fontWeight: 'bold',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
            margin: '0 0 0.5rem 0',
            fontSize: '0.875rem'
          }}>
            <CheckCircle2 size={16} />
            AI 튜터 한 줄 해설
          </h5>
          <div style={{ color: 'var(--foreground)', lineHeight: '1.6' }}>
            {explanation.split('\\n').map((line, i) => (
              <p key={i} style={{ margin: '0 0 0.25rem 0' }}>{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
