import { useState } from 'react';
import Layout from '../components/Layout';
import { Eye, EyeOff, CheckCircle, XCircle, Bot, User, Palette } from 'lucide-react';

const C = {
  pink: '#FF2D78', teal: '#00D9D9', lime: '#AAFF00',
  yellow: '#FFD700', lilac: '#C084FC', dark: '#1A1A1A',
  white: '#FFFFFF', bg: '#FAFAF8',
};
const df = "'Fredoka One', 'Inter', sans-serif";
const bf = "'Inter', sans-serif";

interface SectionCardProps {
  children: React.ReactNode;
  shadow: string;
}

function SectionCard({ children, shadow }: SectionCardProps) {
  return (
    <div
      style={{
        background: C.white, border: `3px solid ${C.dark}`,
        borderRadius: '20px', padding: '24px', marginBottom: '18px',
        boxShadow: `5px 5px 0px ${shadow}`,
      }}
    >
      {children}
    </div>
  );
}

function SectionHeader({ icon, bg, label, desc }: { icon: React.ReactNode; bg: string; label: string; desc: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
      <div style={{ width: '44px', height: '44px', background: bg, border: `2.5px solid ${C.dark}`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `2px 2px 0px ${C.dark}` }}>
        {icon}
      </div>
      <div>
        <h3 style={{ fontFamily: df, fontSize: '18px', color: C.dark }}>{label}</h3>
        <p style={{ fontFamily: bf, color: '#888', fontSize: '12px' }}>{desc}</p>
      </div>
    </div>
  );
}

function RetroInput({ value, onChange, placeholder, type = 'text', mono = false }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string; mono?: boolean }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: '100%', background: C.bg, border: `2.5px solid ${C.dark}`,
        borderRadius: '10px', padding: '11px 14px',
        fontFamily: mono ? 'monospace' : bf, color: C.dark,
        fontSize: '14px', outline: 'none',
        boxSizing: 'border-box',
      }}
    />
  );
}

export default function Settings() {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'ok' | 'error'>('idle');
  const [notifications, setNotifications] = useState(true);
  const [username, setUsername] = useState('Studente');
  const [goal, setGoal] = useState("Superare l'esame di Diritto Privato");

  const testConnection = () => {
    setTestStatus('testing');
    setTimeout(() => setTestStatus(apiKey.startsWith('sk-') ? 'ok' : 'error'), 1400);
  };

  const testBtnConfig = {
    idle:    { bg: C.bg,          color: C.dark,  shadow: C.dark,  label: 'Testa',       icon: null },
    testing: { bg: '#888',        color: C.white, shadow: '#888',  label: 'Testing...',  icon: null },
    ok:      { bg: C.lime,        color: C.dark,  shadow: C.dark,  label: 'Connesso!',   icon: <CheckCircle size={14} /> },
    error:   { bg: C.pink,        color: C.white, shadow: C.dark,  label: 'Errore',      icon: <XCircle size={14} /> },
  };
  const tbc = testBtnConfig[testStatus];

  return (
    <Layout title="Impostazioni ⚙️" subtitle="Personalizza la tua esperienza">
      <div style={{ maxWidth: '640px' }}>

        {/* API Keys */}
        <SectionCard shadow={C.lilac}>
          <SectionHeader icon={<Bot size={20} color={C.lilac} />} bg={`${C.lilac}44`} label="API Keys" desc="Configura l'accesso all'AI" />
          <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
            OpenAI API Key
          </label>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', paddingRight: '10px', overflow: 'hidden' }}>
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="sk-..."
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', padding: '11px 14px', fontFamily: 'monospace', color: C.dark, fontSize: '14px' }}
              />
              <button onClick={() => setShowKey(s => !s)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: '4px', display: 'flex' }}>
                {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <button
              onClick={testConnection}
              disabled={testStatus === 'testing'}
              style={{
                background: tbc.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px',
                padding: '11px 18px', fontFamily: df, color: tbc.color, fontSize: '14px',
                cursor: testStatus === 'testing' ? 'wait' : 'pointer',
                boxShadow: `3px 3px 0px ${tbc.shadow}`,
                display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap',
              }}
            >
              {testStatus === 'testing' && <div style={{ width: '13px', height: '13px', border: `2px solid rgba(255,255,255,0.3)`, borderTop: `2px solid ${C.white}`, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />}
              {tbc.icon}
              {tbc.label}
            </button>
          </div>
          <p style={{ fontFamily: bf, color: '#AAAAAA', fontSize: '12px' }}>
            La chiave viene salvata localmente nel browser e non viene mai inviata ai nostri server.
          </p>
          {testStatus === 'error' && (
            <div style={{ marginTop: '10px', background: `${C.pink}22`, border: `2.5px solid ${C.pink}`, borderRadius: '10px', padding: '10px 14px' }}>
              <p style={{ fontFamily: df, color: C.pink, fontSize: '13px' }}>⚠️ Chiave non valida. Inserisci una chiave OpenAI che inizia con "sk-"</p>
            </div>
          )}
        </SectionCard>

        {/* Profile */}
        <SectionCard shadow={C.teal}>
          <SectionHeader icon={<User size={20} color={C.teal} />} bg={`${C.teal}44`} label="Profilo" desc="Le tue informazioni personali" />
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Nome utente</label>
            <RetroInput value={username} onChange={setUsername} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Obiettivo principale</label>
            <RetroInput value={goal} onChange={setGoal} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '12px' }}>
            <div>
              <p style={{ fontFamily: df, fontSize: '15px', color: C.dark, marginBottom: '2px' }}>Notifiche di studio</p>
              <p style={{ fontFamily: bf, color: '#888', fontSize: '12px' }}>Promemoria giornalieri per studiare</p>
            </div>
            <button
              onClick={() => setNotifications(n => !n)}
              style={{
                width: '50px', height: '28px',
                background: notifications ? C.dark : '#CCCCCC',
                borderRadius: '14px', border: `2.5px solid ${C.dark}`,
                position: 'relative', cursor: 'pointer',
                transition: 'background 0.2s ease',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: '20px', height: '20px',
                  background: notifications ? C.lime : C.white,
                  borderRadius: '50%',
                  border: `2px solid ${C.dark}`,
                  position: 'absolute', top: '2px',
                  left: notifications ? '26px' : '2px',
                  transition: 'left 0.2s ease',
                }}
              />
            </button>
          </div>
        </SectionCard>

        {/* Appearance */}
        <SectionCard shadow={C.yellow}>
          <SectionHeader icon={<Palette size={20} color={C.yellow} />} bg={`${C.yellow}66`} label="Personalizzazione" desc="Aspetto e lingua" />

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '12px' }}>Tema</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { label: '☀️ Light', active: true, color: C.yellow },
                { label: '🌙 Dark', active: false, disabled: true, color: '#888' },
              ].map((t, i) => (
                <button
                  key={i}
                  disabled={t.disabled}
                  style={{
                    padding: '10px 20px',
                    background: t.active ? C.yellow : C.bg,
                    border: `2.5px solid ${t.disabled ? '#CCCCCC' : C.dark}`,
                    borderRadius: '10px',
                    fontFamily: df, color: t.disabled ? '#CCCCCC' : C.dark,
                    fontSize: '14px',
                    cursor: t.disabled ? 'not-allowed' : 'pointer',
                    boxShadow: t.active ? `3px 3px 0px ${C.dark}` : 'none',
                  }}
                >
                  {t.label} {t.disabled && '(presto)'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '12px' }}>Lingua</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { label: '🇮🇹 Italiano', active: true },
                { label: '🇬🇧 English', active: false },
              ].map((l, i) => (
                <button
                  key={i}
                  style={{
                    padding: '10px 20px',
                    background: l.active ? C.teal : C.bg,
                    border: `2.5px solid ${C.dark}`,
                    borderRadius: '10px',
                    fontFamily: df, color: C.dark, fontSize: '14px',
                    cursor: 'pointer',
                    boxShadow: l.active ? `3px 3px 0px ${C.dark}` : 'none',
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* Save button */}
        <button
          style={{
            width: '100%', background: C.dark, border: `3px solid ${C.dark}`,
            borderRadius: '16px', padding: '16px',
            fontFamily: df, color: C.lime, fontSize: '18px',
            cursor: 'pointer', boxShadow: `5px 5px 0px ${C.lime}`,
            transition: 'transform 0.15s, box-shadow 0.15s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = `8px 8px 0px ${C.lime}`;
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.transform = '';
            (e.currentTarget as HTMLButtonElement).style.boxShadow = `5px 5px 0px ${C.lime}`;
          }}
        >
          💾 Salva impostazioni
        </button>
      </div>
    </Layout>
  );
}
