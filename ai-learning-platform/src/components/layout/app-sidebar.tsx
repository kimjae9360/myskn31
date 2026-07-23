"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Trophy, Target, User, MoreHorizontal, TerminalSquare } from "lucide-react";

export function AppSidebar() {
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: "학습", href: "/" },
    { icon: TerminalSquare, label: "실습실", href: "/practice" },
    { icon: Trophy, label: "리더보드", href: "/leaderboard" },
    { icon: Target, label: "퀘스트", href: "/quests" },
    { icon: User, label: "프로필", href: "/profile" },
    { icon: MoreHorizontal, label: "더보기", href: "/more" },
  ];

  return (
    <aside style={{
      width: '250px',
      borderRight: '2px solid var(--sidebar-border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem',
      backgroundColor: 'var(--background)',
      height: '100vh',
    }}>
      <div style={{ paddingBottom: '2rem', paddingLeft: '1rem' }}>
        <h1 style={{ 
          color: 'var(--primary)', 
          fontSize: '1.75rem', 
          fontWeight: '900',
          letterSpacing: '-1px',
          margin: 0
        }}>
          CodeMango
        </h1>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.75rem 1rem',
                borderRadius: '1rem',
                color: isActive ? 'var(--primary)' : 'var(--foreground)',
                backgroundColor: isActive ? 'rgba(255, 184, 0, 0.1)' : 'transparent',
                border: isActive ? '2px solid rgba(255, 184, 0, 0.2)' : '2px solid transparent',
                textDecoration: 'none',
                fontWeight: isActive ? 'bold' : '600',
                transition: 'all 0.2s ease',
              }}
              onMouseOver={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'var(--sidebar-bg)';
              }}
              onMouseOut={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <item.icon size={28} strokeWidth={isActive ? 2.5 : 2} />
              <span style={{ fontSize: '1.1rem', marginTop: '2px' }}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
