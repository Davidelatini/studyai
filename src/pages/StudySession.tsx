import { useState, useEffect, useRef, useCallback } from 'react';
import Layout from '../components/Layout';
import { mockTodaySession } from '../data/mockData';
import { Play, Pause, RotateCcw, Send, CheckCircle, BookOpen, Bot, StickyNote } from 'lucide-react';

const C = {
  pink: '#FF2D78', teal: '#00D9D9', lime: '#AAFF00',
  yellow: '#FFD700', lilac: '#C084FC', dark: '#1A1A1A',
  white: '#FFFFFF', bg: '#FAFAF8',
};
const df = "'Fredoka One', 'Inter', sans-serif";
const bf = "'Inter', sans-serif";

type TabType = 'riassunto' | 'tutor' | 'note';
type TimerMode = 'study' | 'break';
interface Message { role: 'user' | 'assistant'; content: string; }

export default function StudySession() {
  const [activeTab, setActiveTab] = useState<TabType>('riassunto');
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<TimerMode>('study');
  const [pomodoros, setPomodoros] = useState(3);
  const [notes, setNotes] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Ciao! Sono il tuo tutor su Responsabilità Civile. Come posso aiutarti oggi? Puoi chiedermi di spiegare un concetto, fare esempi pratici, o creare domande di verifica.' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [completed, setCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    setTimerSeconds(prev => {
      if (prev <= 1) {
        setTimerRunning(false);
        if (timerMode === 'study') { setPomodoros(p => p + 1); setTimerMode('break'); return 5 * 60; }
        else { setTimerMode('study'); return 25 * 60; }
      }
      return prev - 1;
    });
  }, [timerMode]);

  useEffect(() => {
    if (timerRunning) { intervalRef.current = setInterval(tick, 1000); }
    else { if (intervalRef.current) clearInterval(intervalRef.current); }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [timerRunning, tick]);

  const resetTimer = () => { setTimerRunning(false); setTimerMode('study'); setTimerSeconds(25 * 60); };
  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const circumference = 2 * Math.PI * 54;
  const totalSeconds = timerMode === 'study' ? 25 * 60 : 5 * 60;
  const strokeDashoffset = circumference * (1 - timerSeconds / totalSeconds);
  const timerColor = timerMode === 'study' ? C.pink : C.lime;

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: chatInput }]);
    setChatInput('');
    setTimeout(() => {
      const responses = [
        `Ottima domanda! La ${mockTodaySession.topic} è un argomento fondamentale del diritto civile. Il fatto illecito aquiliano (art. 2043 c.c.) richiede quattro elementi: il fatto (condotta umana), l'ingiustizia del danno, il nesso causale e il dolo o la colpa dell'agente.`,
        `Assolutamente! Facciamo un esempio: se Tizio guida distrattamente e investe Caio causandogli lesioni, risponderà ai sensi dell'art. 2043 c.c. per colpa. Il danno è risarcibile nella componente patrimoniale (spese mediche) e non patrimoniale (danno biologico).`,
        `Perfetto, ti creo una domanda: "Qual è la differenza tra responsabilità contrattuale (art. 1218 c.c.) e responsabilità extracontrattuale (art. 2043 c.c.) in termini di onere della prova?" Prenditi un momento per rispondere!`,
      ];
      setMessages(prev => [...prev, { role: 'assistant', content: responses[Math.floor(Math.random() * responses.length)] }]);
    }, 1000);
  };

  const handleComplete = () => {
    setCompleted(true); setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const tabs: Array<[TabType, typeof BookOpen, string, string]> = [
    ['riassunto', BookOpen, 'Riassunto', C.teal],
    ['tutor', Bot, 'Tutor AI', C.lilac],
    ['note', StickyNote, 'Note', C.yellow],
  ];

  return (
    <Layout title="Sessione di Oggi" subtitle={mockTodaySession.topic}>
      {showConfetti && (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '72px', animation: 'bounce 0.5s ease' }}>🎉</div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 3fr', gap: '24px' }}>
        {/* LEFT */}
        <div>
          {/* Topic card */}
          <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '18px', padding: '22px', marginBottom: '16px', boxShadow: `5px 5px 0px ${C.teal}` }}>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '12px' }}>✦ ARGOMENTO DI OGGI</p>
            <h3 style={{ fontFamily: df, fontSize: '18px', color: C.dark, marginBottom: '4px' }}>{mockTodaySession.topic}</h3>
            <p style={{ fontFamily: bf, color: C.lilac, fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>{mockTodaySession.chapter}</p>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '12px', marginBottom: '6px' }}>📄 {mockTodaySession.document}</p>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '12px', marginBottom: '14px' }}>
              ⏱️ ~<strong style={{ color: C.dark }}>{mockTodaySession.estimatedMinutes} min</strong>
            </p>
            <div style={{ background: C.teal, border: `2.5px solid ${C.dark}`, borderRadius: '12px', padding: '12px', boxShadow: `3px 3px 0px ${C.dark}` }}>
              <p style={{ fontFamily: bf, color: 'rgba(0,0,0,0.55)', fontSize: '10px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>OBIETTIVI</p>
              {mockTodaySession.objectives.map((obj, i) => (
                <p key={i} style={{ fontFamily: bf, color: C.dark, fontSize: '12px', fontWeight: 500, marginBottom: '5px', display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
                  <span style={{ flexShrink: 0 }}>✦</span> {obj}
                </p>
              ))}
            </div>
          </div>

          {/* Pomodoro */}
          <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '18px', padding: '22px', textAlign: 'center', boxShadow: `5px 5px 0px ${C.pink}` }}>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '6px' }}>✦ TIMER POMODORO</p>
            <p style={{ fontFamily: df, color: timerColor, fontSize: '14px', marginBottom: '16px' }}>
              {timerMode === 'study' ? '🍅 Tempo di studio' : '☕ Pausa'}
            </p>

            {/* SVG ring */}
            <div style={{ position: 'relative', width: '128px', height: '128px', margin: '0 auto 16px' }}>
              <svg width="128" height="128" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="64" cy="64" r="54" fill="none" stroke="#E8E8E8" strokeWidth="8" />
                <circle
                  cx="64" cy="64" r="54" fill="none"
                  stroke={timerColor}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: df, fontSize: '28px', color: C.dark }}>
                  {formatTime(timerSeconds)}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '14px' }}>
              <button
                onClick={() => setTimerRunning(r => !r)}
                style={{
                  background: C.dark, border: `2.5px solid ${C.dark}`, borderRadius: '10px',
                  padding: '10px 20px', fontFamily: df, color: timerColor, fontSize: '15px',
                  display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer',
                  boxShadow: `3px 3px 0px ${timerColor}`,
                }}
              >
                {timerRunning ? <Pause size={14} /> : <Play size={14} />}
                {timerRunning ? 'Pausa' : 'Start'}
              </button>
              <button
                onClick={resetTimer}
                style={{ background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '10px', color: C.dark, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                <RotateCcw size={14} />
              </button>
            </div>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '12px' }}>
              Pomodori: {Array.from({ length: pomodoros }, (_, i) => <span key={i}>🍅</span>)}
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            {tabs.map(([tab, Icon, label, color]) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  flex: 1,
                  background: activeTab === tab ? C.dark : C.white,
                  border: `2.5px solid ${C.dark}`,
                  borderRadius: '12px',
                  padding: '10px',
                  fontFamily: df,
                  color: activeTab === tab ? color : '#888',
                  fontSize: '14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                  cursor: 'pointer',
                  boxShadow: activeTab === tab ? `3px 3px 0px ${color}` : '2px 2px 0px transparent',
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '18px', padding: '22px', minHeight: '360px', boxShadow: `5px 5px 0px ${tabs.find(t => t[0] === activeTab)?.[3] ?? C.lilac}` }}>
            {activeTab === 'riassunto' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px', padding: '10px 14px', background: C.teal, border: `2px solid ${C.dark}`, borderRadius: '10px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: C.dark }} />
                  <p style={{ fontFamily: df, color: C.dark, fontSize: '13px' }}>Riassunto generato con AI · Cap. 8</p>
                </div>
                {[
                  { title: '📌 Definizione di fatto illecito', content: "Il fatto illecito aquiliano è disciplinato dall'art. 2043 c.c. ed è composto da quattro elementi: la condotta, l'evento lesivo, il nesso di causalità e l'elemento soggettivo (dolo o colpa)." },
                  { title: '⚖️ Danno patrimoniale vs non patrimoniale', content: 'Il danno patrimoniale comprende il danno emergente e il lucro cessante. Il danno non patrimoniale include il danno biologico, morale ed esistenziale, risarcibile nei casi previsti dalla legge.' },
                  { title: '🔍 Responsabilità oggettiva', content: 'In alcuni casi la legge prescinde dall\'elemento soggettivo: responsabilità per attività pericolose (art. 2050), proprietario di animali (art. 2052), custode (art. 2051 c.c.).' },
                ].map((section, i) => (
                  <div key={i} style={{ marginBottom: '18px', padding: '14px', background: C.bg, border: `2px solid ${C.dark}`, borderRadius: '12px' }}>
                    <h4 style={{ fontFamily: df, fontSize: '15px', color: C.dark, marginBottom: '6px' }}>{section.title}</h4>
                    <p style={{ fontFamily: bf, color: '#555', fontSize: '13px', lineHeight: '1.6' }}>{section.content}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'tutor' && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '360px' }}>
                <div style={{ flex: 1, overflowY: 'auto', marginBottom: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {messages.map((msg, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                      <div
                        style={{
                          maxWidth: '80%', padding: '10px 14px',
                          borderRadius: msg.role === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                          background: msg.role === 'user' ? C.pink : C.white,
                          border: `2.5px solid ${C.dark}`,
                          boxShadow: `2px 2px 0px ${msg.role === 'user' ? C.dark : C.lilac}`,
                          fontFamily: bf, fontSize: '13px', lineHeight: '1.5',
                          color: msg.role === 'user' ? C.white : C.dark,
                        }}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: C.bg, borderRadius: '10px', padding: '10px 12px', border: `2px solid ${C.dark}`, marginBottom: '10px' }}>
                  <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', marginBottom: '8px' }}>💡 Puoi chiedermi:</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {['Spiega questo concetto', 'Fai un esempio pratico', 'Crea una domanda di verifica'].map((s, i) => (
                      <button
                        key={i}
                        onClick={() => setChatInput(s)}
                        style={{ background: C.white, border: `2px solid ${C.dark}`, borderRadius: '8px', padding: '4px 10px', fontFamily: bf, color: C.dark, fontSize: '11px', cursor: 'pointer', boxShadow: `2px 2px 0px ${C.teal}` }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Fai una domanda al tutor..."
                    style={{ flex: 1, background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '10px 14px', fontFamily: bf, color: C.dark, fontSize: '13px', outline: 'none' }}
                  />
                  <button
                    onClick={handleSendMessage}
                    style={{ background: C.dark, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '10px 14px', color: C.lilac, cursor: 'pointer', display: 'flex', alignItems: 'center', boxShadow: `3px 3px 0px ${C.lilac}` }}
                  >
                    <Send size={15} />
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'note' && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '360px' }}>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Scrivi qui le tue note personali..."
                  style={{
                    flex: 1, background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '12px',
                    padding: '14px', fontFamily: bf, color: C.dark, fontSize: '13px',
                    lineHeight: '1.6', outline: 'none', resize: 'none', marginBottom: '12px',
                  }}
                />
                <button
                  style={{
                    background: C.dark, border: `2.5px solid ${C.dark}`, borderRadius: '10px',
                    padding: '10px', fontFamily: df, color: C.yellow, fontSize: '14px',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '6px', boxShadow: `3px 3px 0px ${C.yellow}`,
                  }}
                >
                  💾 Note salvate automaticamente
                </button>
              </div>
            )}
          </div>

          {/* Complete button */}
          {!completed ? (
            <button
              onClick={handleComplete}
              style={{
                width: '100%', marginTop: '16px',
                background: C.lime, color: C.dark,
                border: `3px solid ${C.dark}`, borderRadius: '14px', padding: '16px',
                fontFamily: df, fontSize: '18px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                cursor: 'pointer', boxShadow: `5px 5px 0px ${C.dark}`,
                transition: 'transform 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px)'}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.transform = ''}
            >
              <CheckCircle size={20} /> Sessione Completata!
            </button>
          ) : (
            <div
              style={{
                marginTop: '16px', background: C.lime, border: `3px solid ${C.dark}`,
                borderRadius: '14px', padding: '18px', textAlign: 'center',
                boxShadow: `5px 5px 0px ${C.dark}`,
              }}
            >
              <p style={{ fontFamily: df, color: C.dark, fontSize: '18px', marginBottom: '6px' }}>🎉 Ottimo lavoro!</p>
              <p style={{ fontFamily: bf, color: 'rgba(0,0,0,0.6)', fontSize: '13px' }}>
                Domani: <strong style={{ color: C.dark }}>Diritti Reali - Introduzione</strong>
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
