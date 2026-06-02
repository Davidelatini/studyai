import { Bell, Search } from 'lucide-react';

const C = {
  pink: '#FF2D78',
  teal: '#00D9D9',
  lime: '#AAFF00',
  yellow: '#FFD700',
  dark: '#1A1A1A',
  white: '#FFFFFF',
  bg: '#FAFAF8',
};

const displayFont = "'Fredoka One', 'Inter', sans-serif";
const bodyFont = "'Inter', sans-serif";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header
      style={{
        padding: '18px 32px',
        borderBottom: `3px solid ${C.dark}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: C.white,
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <div>
        <h1
          style={{
            fontFamily: displayFont,
            fontSize: '26px',
            color: C.dark,
            lineHeight: 1,
            letterSpacing: '0.3px',
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontFamily: bodyFont,
              color: '#888888',
              fontSize: '13px',
              marginTop: '3px',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Search */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: C.bg,
            border: `2.5px solid ${C.dark}`,
            borderRadius: '10px',
            padding: '8px 14px',
            boxShadow: `2px 2px 0px ${C.teal}`,
            cursor: 'text',
          }}
        >
          <Search size={14} color="#888888" />
          <input
            placeholder="Cerca..."
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: C.dark,
              fontFamily: bodyFont,
              fontSize: '13px',
              width: '150px',
            }}
          />
        </div>

        {/* Notifications */}
        <button
          style={{
            background: C.dark,
            border: `2.5px solid ${C.dark}`,
            borderRadius: '10px',
            padding: '8px',
            color: C.yellow,
            position: 'relative',
            cursor: 'pointer',
            boxShadow: `2px 2px 0px ${C.yellow}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Bell size={16} />
          <span
            style={{
              position: 'absolute',
              top: '5px',
              right: '5px',
              width: '7px',
              height: '7px',
              background: C.pink,
              borderRadius: '50%',
              border: `1.5px solid ${C.dark}`,
            }}
          />
        </button>

        {/* Avatar */}
        <div
          style={{
            width: '36px',
            height: '36px',
            background: C.pink,
            border: `2.5px solid ${C.dark}`,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: displayFont,
            fontSize: '16px',
            color: C.white,
            cursor: 'pointer',
            boxShadow: `2px 2px 0px ${C.dark}`,
          }}
        >
          S
        </div>
      </div>
    </header>
  );
}
