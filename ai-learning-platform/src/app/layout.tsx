import type { Metadata } from "next";
import { Jua, Nunito } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppTopNav } from "@/components/layout/app-topnav";
import { AITutorChatbot } from "@/components/ai-tutor-chatbot";

const jua = Jua({ subsets: ["latin"], weight: "400", variable: "--font-jua" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "CodeMango",
  description: "Learn AI & Coding the cute, interactive way!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${jua.variable} ${nunito.variable} font-sans`} style={{ fontFamily: 'var(--font-nunito), var(--font-jua), sans-serif' }}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: 'var(--background)' }}>
            {/* Left Sidebar (Desktop) */}
            <AppSidebar />
            
            {/* Main Content Area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <AppTopNav />
              <main style={{ flex: 1, overflowY: 'auto', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                <div className="main-content-wrapper" style={{ margin: '0 auto', width: '100%', maxWidth: '1000px', flex: 1 }}>
                  {children}
                </div>
              </main>
            </div>
          </div>
          <AITutorChatbot />
        </ThemeProvider>
      </body>
    </html>
  );
}
