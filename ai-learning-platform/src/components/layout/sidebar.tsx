"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Code, BrainCircuit, CheckSquare, ChevronRight, LayoutList, ChevronDown, Moon, Sun, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

const MENU_CATEGORIES = [
  {
    title: "00. 개발 환경 설정",
    items: [
      { title: "01. Python 환경 설치", path: "/curriculum/env/python-install", icon: BookOpen }
    ]
  },
  {
    title: "01. 파이썬 기초",
    items: [
      { title: "01. 파이썬 개요", path: "/curriculum/python-basics/01_intro", icon: BookOpen },
      { title: "02. 변수와 데이터타입", path: "/curriculum/python-basics/02_variables", icon: Code },
      { title: "03. 자료구조", path: "/curriculum/python-basics/03_data_structures", icon: BrainCircuit },
      { title: "04. 제어문 컴프리헨션", path: "/curriculum/python-basics/04_control_flow", icon: Code },
      { title: "05. 함수", path: "/curriculum/python-basics/05_functions", icon: Code },
      { title: "06. 객체지향프로그래밍", path: "/curriculum/python-basics/06_oop", icon: BrainCircuit }
    ]
  },
  {
    title: "02. SQL",
    items: [
      { title: "01. SQL 기초", path: "/curriculum/sql/01_intro", icon: BookOpen }
    ]
  },
  {
    title: "03. 웹 크롤링",
    items: [
      { title: "01. 웹 크롤링 기초", path: "/curriculum/web-crawling/01_intro", icon: Code }
    ]
  },
  {
    title: "04. 정형데이터 분석 (Pandas)",
    items: [
      { title: "01. Pandas 기초", path: "/curriculum/pandas/01_intro", icon: BookOpen }
    ]
  },
  {
    title: "05. 데이터 시각화",
    items: [
      { title: "01. 시각화 기초", path: "/curriculum/visualization/01_intro", icon: BrainCircuit }
    ]
  },
  {
    title: "06. 머신러닝",
    items: [
      { title: "01. 머신러닝 기초", path: "/curriculum/ml/01_intro", icon: BrainCircuit }
    ]
  },
  {
    title: "07. 딥러닝",
    items: [
      { title: "01. 딥러닝 기초", path: "/curriculum/dl/01_intro", icon: BrainCircuit }
    ]
  },
  {
    title: "08. NLP",
    items: [
      { title: "01. 자연어처리(NLP) 개요", path: "/curriculum/nlp/01_intro", icon: BookOpen },
      { title: "02. 텍스트 전처리", path: "/curriculum/nlp/02_text_preprocessing", icon: BookOpen },
      { title: "03. 파이썬 정규표현식", path: "/curriculum/nlp/03_regex", icon: Code },
      { title: "04. 토큰화 개념", path: "/curriculum/nlp/04_tokenization", icon: BookOpen },
      { title: "05. Subword Tokenizer", path: "/curriculum/nlp/05_subword_tokenizer", icon: Code },
      { title: "06. Text to Vector (Count)", path: "/curriculum/nlp/06_text_to_vector_count", icon: BrainCircuit },
      { title: "07. Text to Vector (Word Embedding)", path: "/curriculum/nlp/07_text_to_vector_embedding", icon: BrainCircuit },
      { title: "08. Contextualized Embedding (RNN)", path: "/curriculum/nlp/08_rnn", icon: BrainCircuit },
      { title: "09. LSTM 감성분석", path: "/curriculum/nlp/09_lstm_sentiment", icon: Code },
      { title: "10. Seq2Seq 챗봇", path: "/curriculum/nlp/10_seq2seq", icon: BrainCircuit },
      { title: "11. Seq2Seq Attention 챗봇", path: "/curriculum/nlp/11_seq2seq_attention", icon: BrainCircuit },
      { title: "12. Transformer", path: "/curriculum/nlp/12_transformer", icon: BrainCircuit },
    ]
  },
  {
    title: "09. HuggingFace",
    items: [
      { title: "01. 전이학습", path: "/curriculum/huggingface/01_transfer_learning", icon: BrainCircuit },
      { title: "02. HuggingFace 파이프라인", path: "/curriculum/huggingface/02_pipeline", icon: Code },
    ]
  },
  {
    title: "10. AI Agent & RAG",
    items: [
      { title: "01. LLM & LangChain 개요", path: "/curriculum/01_overview", icon: BookOpen },
      { title: "02. Model (모델)", path: "/curriculum/02_model", icon: BrainCircuit },
      { title: "03. Prompt (프롬프트)", path: "/curriculum/03_prompt", icon: Code },
      { title: "04. Output Parser (출력 파서)", path: "/curriculum/04_output_parser", icon: CheckSquare },
      { title: "05. Chain (LCEL)", path: "/curriculum/05_chain_lcel", icon: Code },
      { title: "06. RAG (개요 & 문서분할)", path: "/curriculum/06_rag_overview", icon: BookOpen },
      { title: "07. Embedding & Vector DB", path: "/curriculum/07_vector_db", icon: BrainCircuit },
      { title: "08. Retriever (검색기)", path: "/curriculum/08_retriever", icon: CheckSquare },
      { title: "09. Advanced RAG (심화)", path: "/curriculum/09_advanced_rag", icon: BrainCircuit },
      { title: "10. RAG 평가 (Evaluation)", path: "/curriculum/10_rag_evaluation", icon: CheckSquare },
      { title: "11. AI Agents & LangGraph", path: "/curriculum/11_agents", icon: BrainCircuit },
      { 
        title: "12. GraphRAG", 
        icon: BrainCircuit,
        subItems: [
          { title: "12-1. GraphRAG 개요", path: "/curriculum/graphrag/overview" },
          { title: "12-2. Neo4j 상세 매뉴얼", path: "/curriculum/graphrag/neo4j-guide" }
        ]
      },
      { title: "13. 미니 프로젝트", path: "/curriculum/12_project", icon: Code },
      { title: "14. 트러블슈팅 & FAQ", path: "/curriculum/13_troubleshooting", icon: CheckSquare },
    ]
  }
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [expandedSubCategories, setExpandedSubCategories] = useState<Record<string, boolean>>({});
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    // 현재 경로에 맞는 카테고리만 초기에 열어두기
    const initialExpanded: Record<string, boolean> = {};
    const initialSubExpanded: Record<string, boolean> = {};
    MENU_CATEGORIES.forEach(cat => {
      initialExpanded[cat.title] = cat.items.some(item => {
        if (item.subItems) {
          const subMatch = item.subItems.some(sub => pathname.startsWith(sub.path));
          if (subMatch) initialSubExpanded[item.title] = true;
          return subMatch;
        }
        return item.path && pathname.startsWith(item.path);
      });
    });
    setExpandedCategories(initialExpanded);
    setExpandedSubCategories(initialSubExpanded);

    // 모바일 환경이면 초기 렌더링 시 및 경로 이동 시 사이드바 닫기
    if (window.innerWidth <= 768) {
      setIsOpen(false);
    }
  }, [pathname]);

  const toggleCategory = (title: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const toggleSubCategory = (title: string) => {
    setExpandedSubCategories(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  return (
    <>
      {isOpen && (
        <div 
          className="sidebar-overlay mobile-menu-btn" 
          onClick={() => setIsOpen(false)} 
        />
      )}
      {!isOpen && (
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed',
            top: '0.5rem',
            left: '0.5rem',
            zIndex: 110,
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--sidebar-border)',
            borderRadius: '0.5rem',
            padding: '0.4rem',
            color: 'var(--foreground)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            cursor: 'pointer'
          }}
        >
          <Menu size={20} />
        </button>
      )}
      <aside className={`sidebar-container ${!isOpen ? 'sidebar-closed' : ''}`} style={{
        width: isOpen ? '320px' : '80px',
        background: 'var(--sidebar-bg)',
        borderRight: '1px solid var(--sidebar-border)',
        transition: 'width 0.3s ease',
        display: 'flex',
        flexDirection: 'column'
      }}>
      <div style={{
        padding: isOpen ? '1.5rem 1rem' : '1.5rem 0.5rem',
        borderBottom: '1px solid var(--sidebar-border)',
        display: 'flex',
        flexDirection: isOpen ? 'row' : 'column',
        alignItems: 'center',
        justifyContent: isOpen ? 'space-between' : 'center',
        gap: isOpen ? '0.5rem' : '1.5rem'
      }}>
        {isOpen && (
          <h1 className="animated-gradient-text" style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>
            AI Learning
          </h1>
        )}
        <div style={{ display: 'flex', flexDirection: isOpen ? 'row' : 'column', gap: '0.75rem', alignItems: 'center' }}>
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={{
              background: 'var(--accent)',
              color: 'var(--foreground)',
              border: '1px solid var(--sidebar-border)',
              padding: '0.4rem',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
            }}
            title="테마 변경"
          >
            {mounted ? (theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />) : <div style={{ width: 18, height: 18 }} />}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            style={{ background: 'transparent', border: 'none', color: 'var(--foreground)', cursor: 'pointer', padding: '0.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title={isOpen ? "사이드바 접기" : "사이드바 펼치기"}
          >
            <ChevronRight style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} size={20} />
          </button>
        </div>
      </div>

      <nav style={{ padding: '1rem', flex: 1, overflowY: 'auto' }}>
        {MENU_CATEGORIES.map((category, catIndex) => (
          <div key={category.title} style={{ marginBottom: '2rem' }}>
            {isOpen ? (
              <div 
                onClick={() => toggleCategory(category.title)}
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: 'var(--muted-foreground)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: '0.75rem',
                  padding: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  borderRadius: '0.25rem',
                  transition: 'background 0.2s',
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'var(--accent)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <LayoutList size={16} />
                  {category.title}
                </div>
                <ChevronDown 
                  size={16} 
                  style={{ 
                    transform: expandedCategories[category.title] ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.3s ease'
                  }} 
                />
              </div>
            ) : (
              <div style={{ height: '1px', background: 'var(--sidebar-border)', margin: '1rem 0' }} />
            )}
            
            <ul style={{ 
              listStyle: 'none', 
              padding: 0, 
              margin: 0,
              display: (isOpen && expandedCategories[category.title]) || !isOpen ? 'block' : 'none'
            }}>
              {category.items.map((item) => {
                const hasSubItems = !!item.subItems;
                const isActive = item.path ? pathname.startsWith(item.path) : (hasSubItems && item.subItems!.some(sub => pathname.startsWith(sub.path)));
                
                return (
                  <li key={item.title} style={{ marginBottom: '0.25rem' }}>
                    {hasSubItems ? (
                      <div 
                        onClick={() => toggleSubCategory(item.title)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '0.65rem 0.75rem',
                          borderRadius: '0.5rem',
                          cursor: 'pointer',
                          color: isActive ? 'var(--primary)' : 'var(--foreground)',
                          background: isActive ? 'var(--accent)' : 'transparent',
                          fontWeight: isActive ? 600 : 400,
                          transition: 'all 0.2s ease',
                          justifyContent: 'space-between'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <item.icon size={18} style={{ minWidth: '18px', flexShrink: 0 }} />
                          {isOpen && (
                            <span style={{ marginLeft: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.95rem' }}>
                              {item.title}
                            </span>
                          )}
                        </div>
                        {isOpen && (
                          <ChevronDown 
                            size={16} 
                            style={{ 
                              transform: expandedSubCategories[item.title] ? 'rotate(180deg)' : 'none',
                              transition: 'transform 0.3s ease'
                            }} 
                          />
                        )}
                      </div>
                    ) : (
                      <Link 
                        href={item.path!}
                        prefetch={true}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '0.65rem 0.75rem',
                          borderRadius: '0.5rem',
                          textDecoration: 'none',
                          color: isActive ? 'var(--primary)' : 'var(--foreground)',
                          background: isActive ? 'var(--accent)' : 'transparent',
                          fontWeight: isActive ? 600 : 400,
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <item.icon size={18} style={{ minWidth: '18px', flexShrink: 0 }} />
                        {isOpen && (
                          <span style={{ marginLeft: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.95rem' }}>
                            {item.title}
                          </span>
                        )}
                      </Link>
                    )}

                    {/* 렌더링 서브 아이템 */}
                    {hasSubItems && isOpen && expandedSubCategories[item.title] && (
                      <ul style={{ listStyle: 'none', padding: '0 0 0 1.5rem', margin: '0.25rem 0 0 0' }}>
                        {item.subItems!.map((sub) => {
                          const isSubActive = pathname.startsWith(sub.path);
                          return (
                            <li key={sub.path} style={{ marginBottom: '0.25rem' }}>
                              <Link 
                                href={sub.path}
                                prefetch={true}
                                style={{
                                  display: 'block',
                                  padding: '0.5rem 0.75rem',
                                  borderRadius: '0.5rem',
                                  textDecoration: 'none',
                                  color: isSubActive ? 'var(--primary)' : 'var(--muted-foreground)',
                                  background: isSubActive ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
                                  fontWeight: isSubActive ? 600 : 400,
                                  fontSize: '0.85rem',
                                  transition: 'all 0.2s ease',
                                }}
                              >
                                {sub.title}
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
    </>
  );
}
