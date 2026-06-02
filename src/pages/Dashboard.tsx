import { useState } from 'react';
import Layout from '../components/Layout';
import { mockStudyPlan, mockTodaySession } from '../data/mockData';
import { Play, SkipForward, Calendar, CheckSquare, Clock, Flame, ChevronRight } from 'lucide-react';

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

/* ── KPI card ─────────────────────────────────────────── */
interface KpiCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  unit: string;
  bg: string;
  shadow: string;
  rotate: string;
}

function KpiCard({ icon, label, value, unit, bg, shadow, rotate }: KpiCardProps) {
  return (
    <div
      style={{
        background: bg,
        border: `3px solid ${C.dark}`,
        borderRadius: '18px',
        padding: '20px 22px',
        transform: rotate,
        boxShadow: `5px 5px 0px ${shadow}`,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) translateY(-4px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = `7px 7px 0px ${shadow}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = rotate;
        (e.currentTarget as HTMLDivElement).style.boxShadow = `5px 5px 0px ${shadow}`;
      }}
    >
      <div
        style={{
          width: '40px',
          height: '40px',
          background: C.dark,
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '14px',
          border: `2px solid ${C.dark}`,
        }}
      >
        {icon}
      </div>
      <p
        style={{
          fontFamily: bodyFont,
          color: 'rgba(0,0,0,0.55)',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.8px',
          textTransform: 'uppercase',
          marginBottom: '4px',
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: displayFont,
          fontSize: '36px',
          color: C.dark,
          lineHeight: 1,
          marginBottom: '2px',
        }}
      >
        {value}
      </p>
      <p style={{ fontFamily: bodyFont, color: 'rgba(0,0,0,0.45)', fontSize: '12px' }}>{unit}</p>
    </div>
  );
}

/* ── Main component ──────────────────────────────────── */
export default function Dashboard() {
  const today = new Date().toLocaleDateString('it-IT', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const [sessionStarted, setSessionStarted] = useState(false);

  const nextDays = [
    { date: 'Domani, 28 Feb', topic: 'Diritti Reali - Introduzione', hours: 2, color: C.teal },
    { date: 'Giovedì, 29 Feb', topic: 'Possesso e Detenzione', hours: 2, color: C.pink },
    { date: 'Venerdì, 1 Mar', topic: 'Usucapione', hours: 3, color: C.yellow },
  ];

  return (
    <Layout
      title={`Buongiorno! 👋`}
      subtitle={today.charAt(0).toUpperCase() + today.slice(1)}
    >
      {/* ── Exam countdown banner ── */}
      <div
        style={{
          background: C.pink,
          border: `3px solid ${C.dark}`,
          borderRadius: '20px',
          padding: '24px 28px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: `6px 6px 0px ${C.dark}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Corner dots */}
        {[['8px', '12px'], ['8px', 'auto'], ['auto', '12px'], ['auto', 'auto']].map(([top, left], i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.25)',
              top: i < 2 ? top : 'auto',
              bottom: i >= 2 ? '8px' : 'auto',
              left: left === 'auto' ? 'auto' : left,
              right: left === 'auto' ? '12px' : 'auto',
            }}
          />
        ))}

        <div>
          <p
            style={{
              fontFamily: bodyFont,
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.8)',
              marginBottom: '6px',
            }}
          >
            📅 Esame in arrivo
          </p>
          <h2
            style={{
              fontFamily: displayFont,
              fontSize: '24px',
              color: C.white,
              marginBottom: '4px',
              textShadow: `2px 2px 0px rgba(0,0,0,0.2)`,
            }}
          >
            Diritto Privato — esame tra{' '}
            <span style={{ fontSize: '32px' }}>{mockStudyPlan.daysLeft}</span> giorni
          </h2>
          <p
            style={{
              fontFamily: bodyFont,
              fontSize: '13px',
              color: 'rgba(255,255,255,0.85)',
              marginBottom: '16px',
            }}
          >
            Sei in orario! Continua così 🚀
          </p>
          {/* Progress bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                background: 'rgba(255,255,255,0.3)',
                borderRadius: '6px',
                height: '8px',
                width: '260px',
                border: '1.5px solid rgba(0,0,0,0.15)',
              }}
            >
              <div
                style={{
                  background: C.lime,
                  width: `${mockStudyPlan.progress}%`,
                  height: '100%',
                  borderRadius: '5px',
                  boxShadow: `0 0 8px ${C.lime}88`,
                }}
              />
            </div>
            <span
              style={{
                fontFamily: displayFont,
                fontSize: '14px',
                color: C.lime,
                textShadow: `1px 1px 0px rgba(0,0,0,0.3)`,
              }}
            >
              {mockStudyPlan.progress}%
            </span>
          </div>
        </div>

        {/* Big day number */}
        <div
          style={{
            textAlign: 'center',
            background: C.dark,
            border: `3px solid ${C.dark}`,
            borderRadius: '18px',
            padding: '16px 24px',
            boxShadow: `4px 4px 0px ${C.lime}`,
            minWidth: '100px',
          }}
        >
          <div
            style={{
              fontFamily: displayFont,
              fontSize: '52px',
              color: C.lime,
              lineHeight: 1,
            }}
          >
            {mockStudyPlan.daysLeft}
          </div>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: '12px',
              color: 'rgba(255,255,255,0.7)',
              marginTop: '4px',
            }}
          >
            giorni
          </div>
        </div>
      </div>

      {/* ── KPI Grid ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '18px',
          marginBottom: '24px',
        }}
      >
        <KpiCard
          icon={<Calendar size={18} color={C.teal} />}
          label="Giorni rimasti"
          value={mockStudyPlan.daysLeft}
          unit="giorni all'esame"
          bg={C.teal}
          shadow={C.dark}
          rotate="rotate(-1deg)"
        />
        <KpiCard
          icon={<CheckSquare size={18} color={C.lime} />}
          label="Argomenti completati"
          value={`${mockStudyPlan.completedTopics}/${mockStudyPlan.totalTopics}`}
          unit="argomenti"
          bg={C.lime}
          shadow={C.dark}
          rotate="rotate(1deg)"
        />
        <KpiCard
          icon={<Clock size={18} color={C.yellow} />}
          label="Ore studiate oggi"
          value={`${mockStudyPlan.hoursStudiedToday}h`}
          unit="di sessione"
          bg={C.yellow}
          shadow={C.dark}
          rotate="rotate(0.5deg)"
        />
        <KpiCard
          icon={<Flame size={18} color={C.pink} />}
          label="Streak attuale"
          value={mockStudyPlan.streak}
          unit="giorni consecutivi"
          bg={C.pink}
          shadow={C.dark}
          rotate="rotate(-0.5deg)"
        />
      </div>

      {/* ── Today's Session ── */}
      <div
        style={{
          background: C.white,
          border: `3px solid ${C.dark}`,
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '24px',
          boxShadow: `5px 5px 0px ${C.lilac}`,
        }}
      >
        <p
          style={{
            fontFamily: bodyFont,
            color: '#888888',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          ✦ OGGI DEVI STUDIARE
        </p>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px' }}>
          <div style={{ flex: 1 }}>
            <h3
              style={{
                fontFamily: displayFont,
                fontSize: '22px',
                color: C.dark,
                marginBottom: '4px',
              }}
            >
              {mockTodaySession.topic}
            </h3>
            <p
              style={{
                fontFamily: bodyFont,
                color: C.lilac,
                fontSize: '13px',
                fontWeight: 600,
                marginBottom: '6px',
              }}
            >
              {mockTodaySession.chapter}
            </p>
            <p
              style={{
                fontFamily: bodyFont,
                color: '#888888',
                fontSize: '13px',
                marginBottom: '20px',
              }}
            >
              📄 {mockTodaySession.document} · ⏱️ ~{mockTodaySession.estimatedMinutes} minuti
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {/* Start button */}
              <button
                onClick={() => setSessionStarted(true)}
                style={{
                  background: sessionStarted ? C.lime : C.dark,
                  color: sessionStarted ? C.dark : C.white,
                  fontFamily: displayFont,
                  fontSize: '16px',
                  borderRadius: '12px',
                  padding: '12px 24px',
                  border: `2.5px solid ${C.dark}`,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: `4px 4px 0px ${sessionStarted ? C.dark : C.teal}`,
                  transition: 'transform 0.15s, box-shadow 0.15s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = '';
                }}
              >
                <Play size={15} />
                {sessionStarted ? 'Sessione avviata! ✦' : 'Inizia Sessione'}
              </button>

              {/* Skip button */}
              <button
                style={{
                  background: 'transparent',
                  color: '#888888',
                  fontFamily: bodyFont,
                  fontSize: '14px',
                  fontWeight: 600,
                  borderRadius: '12px',
                  padding: '12px 20px',
                  border: `2.5px solid #CCCCCC`,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'border-color 0.15s, color 0.15s',
                }}
                onMouseEnter={(e) => {
                  const btn = e.currentTarget as HTMLButtonElement;
                  btn.style.borderColor = C.dark;
                  btn.style.color = C.dark;
                }}
                onMouseLeave={(e) => {
                  const btn = e.currentTarget as HTMLButtonElement;
                  btn.style.borderColor = '#CCCCCC';
                  btn.style.color = '#888888';
                }}
              >
                <SkipForward size={14} />
                Rimanda a domani
              </button>
            </div>
          </div>

          {/* Objectives box */}
          <div
            style={{
              background: C.teal,
              border: `3px solid ${C.dark}`,
              borderRadius: '14px',
              padding: '16px',
              minWidth: '160px',
              boxShadow: `4px 4px 0px ${C.dark}`,
            }}
          >
            <p
              style={{
                fontFamily: bodyFont,
                color: 'rgba(0,0,0,0.6)',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '10px',
              }}
            >
              Obiettivi
            </p>
            {mockTodaySession.objectives.map((obj, i) => (
              <p
                key={i}
                style={{
                  fontFamily: bodyFont,
                  color: C.dark,
                  fontSize: '12px',
                  fontWeight: 500,
                  marginBottom: '7px',
                  display: 'flex',
                  gap: '6px',
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ flexShrink: 0, marginTop: '1px' }}>✦</span>
                {obj}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* ── Next Sessions ── */}
      <div
        style={{
          background: C.white,
          border: `3px solid ${C.dark}`,
          borderRadius: '20px',
          padding: '24px',
          boxShadow: `5px 5px 0px ${C.yellow}`,
        }}
      >
        <p
          style={{
            fontFamily: bodyFont,
            color: '#888888',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          ✦ PROSSIME SESSIONI
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {nextDays.map((day, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                background: C.bg,
                borderRadius: '12px',
                border: `2.5px solid ${C.dark}`,
                borderLeft: `6px solid ${day.color}`,
                cursor: 'pointer',
                transition: 'transform 0.15s, box-shadow 0.15s',
                boxShadow: '2px 2px 0px transparent',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = 'translateX(4px)';
                el.style.boxShadow = `3px 3px 0px ${day.color}`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = '';
                el.style.boxShadow = '2px 2px 0px transparent';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: day.color,
                    border: `2px solid ${C.dark}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: displayFont,
                    fontSize: '13px',
                    color: C.dark,
                    flexShrink: 0,
                  }}
                >
                  {i + 2}
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: bodyFont,
                      fontSize: '14px',
                      color: C.dark,
                      fontWeight: 600,
                    }}
                  >
                    {day.topic}
                  </p>
                  <p
                    style={{
                      fontFamily: bodyFont,
                      fontSize: '12px',
                      color: '#888888',
                      marginTop: '2px',
                    }}
                  >
                    {day.date}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    fontFamily: displayFont,
                    fontSize: '14px',
                    color: C.dark,
                    background: day.color,
                    border: `2px solid ${C.dark}`,
                    borderRadius: '8px',
                    padding: '3px 10px',
                  }}
                >
                  {day.hours}h
                </span>
                <ChevronRight size={16} color="#AAAAAA" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
