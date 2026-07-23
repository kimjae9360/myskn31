"use client";

import { useEffect, useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [collapseMode, setCollapseMode] = useState<'full' | 'collapsed'>('full');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHandleHovered, setIsHandleHovered] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const mainEl = document.querySelector('main');
    if (!mainEl) return;

    const handleScroll = () => {
      setIsScrolled(mainEl.scrollTop > 50);
    };

    mainEl.addEventListener('scroll', handleScroll);
    return () => mainEl.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    
    // MDX 콘텐츠가 렌더링될 시간을 약간 기다립니다.
    const timeout = setTimeout(() => {
      // 1. 페이지 내의 h2, h3 요소들을 모두 찾습니다. (MDX에서 생성된 것들)
      const elements = Array.from(document.querySelectorAll("main h2, main h3"))
        .filter((el) => el.id) // id가 있는 것만
        .map((el) => ({
          id: el.id,
          text: el.textContent || "",
          level: Number(el.tagName.substring(1)),
        }));

      setHeadings(elements);

      // 2. IntersectionObserver를 사용해 현재 스크롤 위치의 활성 제목을 찾습니다.
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
            }
          });
        },
        { 
          root: document.querySelector('main'),
          rootMargin: "-80px 0px -60% 0px" 
        }
      );

      elements.forEach((heading) => {
        const el = document.getElementById(heading.id);
        if (el) observer?.observe(el);
      });
    }, 100); // 100ms 지연

    return () => {
      clearTimeout(timeout);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  if (headings.length === 0) return null;

  const btnStyle = (active: boolean) => ({
    background: active ? 'var(--primary)' : 'transparent',
    color: active ? '#fff' : 'var(--foreground)',
    border: `1px solid ${active ? 'var(--primary)' : 'var(--sidebar-border)'}`,
    borderRadius: '4px',
    padding: '2px 6px',
    fontSize: '0.65rem',
    cursor: 'pointer',
    opacity: active ? 1 : 0.6,
    transition: 'all 0.2s ease'
  });

  const visibleHeadings = headings;

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      zIndex: 40,
      background: collapseMode === 'collapsed' ? 'transparent' : 'var(--glass-bg)',
      backdropFilter: collapseMode === 'collapsed' ? 'none' : 'blur(12px)',
      WebkitBackdropFilter: collapseMode === 'collapsed' ? 'none' : 'blur(12px)',
      borderBottom: collapseMode === 'collapsed' ? 'none' : '1px solid var(--sidebar-border)',
      padding: collapseMode === 'collapsed' ? '0' : '0.75rem 2rem',
      margin: 0,
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      flexWrap: 'wrap',
      boxShadow: collapseMode === 'collapsed' ? 'none' : '0 4px 20px -10px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
    }} className="toc-horizontal-container">
      {collapseMode !== 'collapsed' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          <h4 style={{ margin: 0, color: 'var(--foreground)', opacity: 0.8, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center' }}>
            목차 ⚡
          </h4>
          <div style={{ width: '1px', height: '16px', background: 'var(--sidebar-border)', margin: '0 0.5rem' }} />
        </div>
      )}
      {collapseMode !== 'collapsed' && (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {visibleHeadings.map((heading) => {
            const isActive = activeId === heading.id;
            return (
              <li key={heading.id} style={{ display: 'inline-block' }}>
                <a
                  href={`#${heading.id}`}
                  style={{
                    textDecoration: 'none',
                    color: isActive ? 'var(--primary)' : 'var(--foreground)',
                    opacity: isActive ? 1 : 0.75,
                    fontWeight: isActive ? 700 : 500,
                    fontSize: heading.level === 2 ? '0.9rem' : '0.85rem',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '2rem',
                    background: isActive ? 'rgba(59, 130, 246, 0.15)' : 'var(--accent)',
                    border: `1px solid ${isActive ? 'rgba(59, 130, 246, 0.3)' : 'transparent'}`,
                    transition: 'all 0.2s ease',
                    display: 'inline-block',
                  }}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(heading.id);
                  const tocContainer = document.querySelector('.toc-horizontal-container') as HTMLElement;
                  const mainEl = document.querySelector('main');
                  
                  if (el && mainEl) {
                    // 현재 TOC(목차)의 실제 렌더링 높이를 동적으로 가져옴 (기본값 80)
                    const tocHeight = tocContainer ? tocContainer.offsetHeight : 80;
                    
                    // 뷰포트 기준 현재 엘리먼트의 상단 좌표에서 main 컨테이너의 상단 좌표를 빼고 
                    // 현재 스크롤 위치를 더하면, main 내부에서의 정확한 절대 Y 위치가 나옴.
                    // 거기서 TOC 높이와 여백(10px)을 빼서 헤더에 가려지지 않게 함
                    const absoluteTop = el.getBoundingClientRect().top + mainEl.scrollTop - mainEl.getBoundingClientRect().top;
                    
                    mainEl.scrollTo({ top: absoluteTop - tocHeight - 10, behavior: 'smooth' });
                  }
                }}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
      )}

      <div 
        onMouseEnter={() => setIsHandleHovered(true)}
        onMouseLeave={() => setIsHandleHovered(false)}
        style={{
          position: 'absolute',
          bottom: '-22px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '4px',
          padding: '0 8px 2px 8px',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--sidebar-border)',
          borderTop: '1px solid transparent',
          borderBottomLeftRadius: '8px',
          borderBottomRightRadius: '8px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
          zIndex: 50,
          opacity: isScrolled && !isHandleHovered ? 0.2 : 1,
          transition: 'opacity 0.3s ease',
        }}
      >
        {collapseMode === 'full' ? (
          <button 
            onClick={() => setCollapseMode('collapsed')}
            title="목차 접기"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--foreground)', opacity: 0.7, padding: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
            onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}
          >
            <ChevronUp size={16} />
          </button>
        ) : (
          <button 
            onClick={() => setCollapseMode('full')}
            title="목차 펼치기"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--foreground)', opacity: 0.7, padding: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
            onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}
          >
            <ChevronDown size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
