import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export default function Layout({ children, title, subtitle }: LayoutProps) {
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#FAFAF8' }}>
      <Sidebar />
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: '#FAFAF8',
        }}
      >
        <Header title={title} subtitle={subtitle} />
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '28px 32px',
            background: '#FAFAF8',
          }}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
