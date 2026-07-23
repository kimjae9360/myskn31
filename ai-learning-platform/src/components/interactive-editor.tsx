"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Code as CodeIcon, RefreshCcw, Loader2 } from "lucide-react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/themes/prism-tomorrow.css';

interface InteractiveEditorProps {
  referenceCode: string;
  expectedOutput: string;
  whyMessage: string;
}

export function InteractiveEditor({ referenceCode, expectedOutput, whyMessage }: InteractiveEditorProps) {
  const [userCode, setUserCode] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const runMockFallback = () => {
    if (!expectedOutput) {
      setOutput("결과가 없습니다.");
      setIsRunning(false);
      return;
    }

    const isStream = userCode.includes(".stream") || referenceCode.includes(".stream");
    if (isStream) {
      let currentText = "";
      let i = 0;
      const chunkSize = Math.max(1, Math.floor(expectedOutput.length / 40)); 
      const interval = setInterval(() => {
        currentText += expectedOutput.substring(i, i + chunkSize);
        setOutput(currentText);
        i += chunkSize;
        if (i >= expectedOutput.length) {
          clearInterval(interval);
          setIsRunning(false);
        }
      }, 30);
    } else {
      setTimeout(() => {
        setOutput(expectedOutput);
        setIsRunning(false);
      }, 800);
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    setOutput("Running...");

    // Pyodide removed due to WebAssembly OOM and lack of support for LangChain/Transformers in browser.
    runMockFallback();
  };

  const loadReference = () => {
    setUserCode(referenceCode);
    setOutput(null);
  };

  return (
    <div style={{
      border: '1px solid #333333',
      borderRadius: '0.35rem',
      overflow: 'hidden',
      background: '#1e1e1e',
      boxShadow: '0 6px 16px rgba(0, 0, 0, 0.4)',
      marginTop: '2rem',
      marginBottom: '2rem',
      color: '#d4d4d4',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0.4rem 1rem', background: '#2d2d2d', borderBottom: '1px solid #1e1e1e'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#cccccc' }}>
          <CodeIcon size={16} color="#4fc1ff" />
          <span style={{ fontWeight: 500, fontSize: '0.85rem', letterSpacing: '0.3px', color: '#9cdcfe' }}>main.py</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={loadReference} style={{
            display: 'flex', alignItems: 'center', gap: '0.35rem',
            background: '#333333', border: '1px solid #444444',
            padding: '0.35rem 0.85rem', borderRadius: '0.25rem', cursor: 'pointer',
            color: '#cccccc', fontSize: '0.85rem', transition: 'background 0.2s'
          }} onMouseOver={e => e.currentTarget.style.background = '#444'} onMouseOut={e => e.currentTarget.style.background = '#333'}>
            <RefreshCcw size={14} /> 참고 코드 불러오기
          </button>
          <button onClick={handleRun} disabled={isRunning} style={{
            display: 'flex', alignItems: 'center', gap: '0.35rem',
            background: '#0e639c', border: 'none', color: '#ffffff',
            padding: '0.35rem 1rem', borderRadius: '0.25rem', cursor: 'pointer',
            fontSize: '0.85rem', transition: 'background 0.2s', opacity: isRunning ? 0.7 : 1
          }} onMouseOver={e => { if(!isRunning) e.currentTarget.style.background = '#1177bb' }} onMouseOut={e => { if(!isRunning) e.currentTarget.style.background = '#0e639c' }}>
            <Play size={14} fill="currentColor" /> {isRunning ? '실행 중...' : '실행 (Run)'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', minHeight: '400px' }}>
        <div style={{ flex: 1, borderRight: '1px solid #333333', position: 'relative', overflowY: 'auto', background: '#1e1e1e', padding: '0.5rem 0' }}>
          <Editor
            value={userCode}
            onValueChange={code => setUserCode(code)}
            highlight={code => Prism.highlight(code, Prism.languages.python || Prism.languages.javascript, 'python')}
            padding={16}
            placeholder="# 여기에 코드를 입력하세요. 참고 코드를 불러와서 실행해보는 것을 추천합니다."
            style={{
              fontFamily: '"Consolas", "Fira Code", monospace',
              fontSize: '16px',
              lineHeight: '1.6',
              minHeight: '100%',
              color: '#d4d4d4',
              outline: 'none',
              background: '#1e1e1e'
            }}
            textareaClassName="editor-textarea"
          />
        </div>

        <div style={{ width: '45%', background: '#1e1e1e', color: '#cccccc', padding: '1rem', overflowY: 'auto', overflowX: 'hidden' }}>
          <div style={{ fontSize: '0.8rem', color: '#cccccc', marginBottom: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ borderBottom: '1px solid #4fc1ff', paddingBottom: '0.2rem' }}>TERMINAL</span>
          </div>
          {output !== null ? (
            <SyntaxHighlighter 
              language="python" 
              style={vscDarkPlus} 
              wrapLongLines={true}
              wrapLines={true}
              lineProps={{ style: { whiteSpace: 'pre-wrap', wordBreak: 'break-all', fontSize: '15px', fontFamily: '"Consolas", "Fira Code", monospace' } }}
              customStyle={{ margin: 0, padding: 0, background: 'transparent', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}
            >
              {output}
            </SyntaxHighlighter>
          ) : (
            <div style={{ color: '#555', fontStyle: 'italic', fontSize: '0.875rem' }}>
              결과가 여기에 표시됩니다...
            </div>
          )}
        </div>
      </div>

      {whyMessage && (
        <div style={{
          padding: '1.25rem', background: '#252526', borderTop: '1px solid #333333',
          fontSize: '0.95rem', color: '#cccccc', lineHeight: '1.6'
        }}>
          <div style={{ fontWeight: 600, marginBottom: '0.5rem', color: '#4fc1ff', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span role="img" aria-label="lightbulb">💡</span> 코드 핵심 해설
          </div>
          <div style={{ whiteSpace: 'pre-wrap', color: '#aaaaaa' }}>
            {whyMessage}
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}} />
    </div>
  );
}
