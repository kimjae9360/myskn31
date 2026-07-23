"use client";

import Link from "next/link";
import { BookOpen, Code, Cpu, Brain, Sparkles, Database, Layers, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const aiCourseUnits = [
    { id: "unit1", title: "Unit 1: 파이썬 기초", desc: "AI의 기본 언어 장착하기", path: "/curriculum/python-basics", icon: Code, color: "#1CB0F6", shadow: "#1899D6" },
    { id: "unit2", title: "Unit 2: 머신러닝", desc: "데이터가 스스로 학습하는 마법", path: "/curriculum/ml-basics", icon: Database, color: "#FFB800", shadow: "#E5A600" },
    { id: "unit3", title: "Unit 3: 딥러닝", desc: "인공신경망으로 더 깊은 지능을", path: "/curriculum/dl-basics", icon: Brain, color: "#FF4B4B", shadow: "#D93D3D" },
    { id: "unit4", title: "Unit 4: LLM", desc: "거대 언어 모델의 원리 파헤치기", path: "/curriculum/llm-basics", icon: Cpu, color: "#CE82FF", shadow: "#A568CC" },
    { id: "unit5", title: "Unit 5: RAG", desc: "검색 증강 생성으로 똑똑한 챗봇 만들기", path: "/curriculum/rag-basics", icon: Sparkles, color: "#2B2B2B", shadow: "#111111" },
  ];

  const singleCourses = [
    { id: "web", title: "웹 프론트엔드", desc: "HTML, CSS, JS 기초", path: "/curriculum/frontend-basics", icon: Layers, color: "#FF9600" },
    { id: "python", title: "파이썬 기초", desc: "프로그래밍 첫걸음", path: "/curriculum/python-basics", icon: Code, color: "#1CB0F6" },
    { id: "ml", title: "머신러닝", desc: "Scikit-Learn 마스터", path: "/curriculum/ml-basics", icon: Database, color: "#FFB800" },
    { id: "dl", title: "딥러닝", desc: "PyTorch & TensorFlow", path: "/curriculum/dl-basics", icon: Brain, color: "#FF4B4B" },
    { id: "llm", title: "LLM 실전", desc: "프롬프트 & 파인튜닝", path: "/curriculum/llm-basics", icon: Cpu, color: "#CE82FF" },
    { id: "rag", title: "RAG 실습", 단일: "LangChain 연동", path: "/curriculum/rag-basics", icon: Sparkles, color: "#2B2B2B" },
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', paddingBottom: '5rem' }}>
      
      {/* 헤더 */}
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--foreground)', marginBottom: '0.5rem' }}>무엇을 배울까요?</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--muted-foreground)' }}>CodeMango와 함께 신나는 AI 여정을 시작하세요!</p>
      </div>

      {/* 단일 과목 코스 */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🧩 단일 과목 마스터 <span style={{ fontSize: '1rem', color: 'var(--muted-foreground)', fontWeight: 'normal' }}>(원하는 과목만 쏙쏙!)</span>
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '1.5rem' 
        }}>
          {singleCourses.map((course) => (
            <Link key={course.id} href={course.path} style={{ textDecoration: 'none' }}>
              <div style={{
                backgroundColor: 'var(--card-bg)',
                border: '2px solid var(--sidebar-border)',
                borderRadius: '1.5rem',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'all 0.2s',
                cursor: 'pointer',
                boxShadow: '0 4px 0 var(--sidebar-border)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = course.color;
                e.currentTarget.style.boxShadow = `0 4px 0 ${course.color}`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'var(--sidebar-border)';
                e.currentTarget.style.boxShadow = '0 4px 0 var(--sidebar-border)';
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translateY(4px)';
                e.currentTarget.style.boxShadow = '0 0 0 transparent';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 4px 0 ${course.color}`;
              }}
              >
                <div style={{ color: course.color }}>
                  <course.icon size={36} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: '0 0 0.25rem 0', color: 'var(--foreground)' }}>{course.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>{course.desc || course.단일}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI 정규 코스 (커리큘럼 코스) */}
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🔥 통합 AI 커리큘럼 코스 <span style={{ fontSize: '1rem', color: 'var(--muted-foreground)', fontWeight: 'normal' }}>(순서대로 따라가요!)</span>
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {aiCourseUnits.map((unit, index) => (
            <Link key={unit.id} href={unit.path} style={{ textDecoration: 'none' }}>
              <div style={{
                backgroundColor: unit.color,
                borderRadius: '1.5rem',
                padding: '1.5rem 2rem',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: `0 6px 0 ${unit.shadow}`,
                transition: 'transform 0.1s',
                cursor: 'pointer'
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translateY(6px)';
                e.currentTarget.style.boxShadow = '0 0 0 transparent';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 6px 0 ${unit.shadow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 6px 0 ${unit.shadow}`;
              }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.2)', 
                    padding: '1rem', 
                    borderRadius: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <unit.icon size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>{unit.title}</h3>
                    <p style={{ margin: 0, opacity: 0.9 }}>{unit.desc}</p>
                  </div>
                </div>
                <ArrowRight size={28} opacity={0.5} />
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
