import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Brain,
  CreditCard,
  FileText,
  BarChart3,
  Settings,
  Sparkles,
  Home,
} from 'lucide-react';

const C = {
  pink: '#FF2D78',
  teal: '#00D9D9',
  lime: '#AAFF00',
  yellow: '#FFD700',
  lilac: '#C084FC',
  dark: '#1A1A1A',
  white: '#FFFFFF',
  bg: '#FAFAF8',
};

const displayFont = "'Fredoka One', 'Inter', sans-serif";
const bodyFont = "'Inter', sans-serif";

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', accent: C.teal },
  { path: '/piano', icon: CalendarDays, label: 'Piano di Studio', accent: C.lime },
  { path: '/repository', icon: BookOpen, label: 'Repository', accent: C.yellow },
  { path: '/sessione', icon: Brain, label: 'Sessione di Oggi', accent: C.pink },
  { path: '/flashcard', icon: CreditCard, label: 'Flashcard', accent: C.lilac },
  { path: '/quiz', icon: FileText, label: 'Quiz', accent: C.teal },
  { path: '/progressi', icon: BarChart3, label: 'Progressi', accent: C.lime },
  { path: '/impostazioni', icon: Settings, label: 'Impostazioni', accent: C.yellow },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: '260px',
        minWidth: '260px',
        background: C.white,
        borderRight: `3px solid ${C.dark}`,
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'sticky',
        top: 0,
        overflowY: 'auto',
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '22px 20px 18px',
          borderBottom: `3px solid ${C.dark}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              background: C.dark,
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `2px solid ${C.dark}`,
              boxShadow: `2px 2px 0px ${C.yellow}`,
            }}
          >
            <Sparkles size={18} color={C.yellow} />
          </div>
          <span
            style={{
              fontFamily: displayFont,
              fontSize: '22px',
              color: C.dark,
              letterSpacing: '0.3px',
            }}
          >
            StudyAI
          </span>
        </div>
        {/* Back to home link */}
        <Link
          to="/"
          title="Homepage"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '30px',
            height: '30px',
            borderRadius: '8px',
            border: `2px solid ${C.dark}`,
            color: C.dark,
            background: C.bg,
            transition: 'background 0.15s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = C.lime;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = C.bg;
          }}
        >
          <Home size={14} />
        </Link>
      </div>

      {/* Navigation */}
      <nav style={{ padding: '10px 0', flex: 1 }}>
        {navItems.map(({ path, icon: Icon, label, accent }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/dashboard'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 16px',
              margin: '3px 10px',
              borderRadius: '10px',
              color: isActive ? C.white : '#444444',
              background: isActive ? C.dark : 'transparent',
              border: isActive ? `2px solid ${C.dark}` : '2px solid transparent',
              boxShadow: isActive ? `3px 3px 0px ${accent}` : 'none',
              fontWeight: isActive ? '600' : '400',
              fontFamily: bodyFont,
              fontSize: '14px',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            })}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              if (!el.classList.contains('active')) {
                el.style.background = '#F0F0EC';
                el.style.color = C.dark;
              }
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              if (!el.classList.contains('active')) {
                el.style.background = 'transparent';
                el.style.color = '#444444';
              }
            }}
          >
            <Icon size={17} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer — exam countdown */}
      <div
        style={{
          padding: '16px',
          borderTop: `3px solid ${C.dark}`,
        }}
      >
        <div
          style={{
            background: C.pink,
            border: `2.5px solid ${C.dark}`,
            borderRadius: '14px',
            padding: '14px',
            boxShadow: `4px 4px 0px ${C.dark}`,
          }}
        >
          <p
            style={{
              fontFamily: displayFont,
              fontSize: '14px',
              color: C.white,
              marginBottom: '4px',
            }}
          >
            🎯 Esame tra 23 giorni
          </p>
          <p
            style={{
              fontFamily: bodyFont,
              color: 'rgba(255,255,255,0.85)',
              fontSize: '11px',
              marginBottom: '10px',
            }}
          >
            Diritto Privato · 34% completato
          </p>
          <div
            style={{
              background: 'rgba(255,255,255,0.3)',
              borderRadius: '6px',
              height: '6px',
              border: `1.5px solid rgba(0,0,0,0.2)`,
            }}
          >
            <div
              style={{
                background: C.lime,
                width: '34%',
                height: '100%',
                borderRadius: '4px',
              }}
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
