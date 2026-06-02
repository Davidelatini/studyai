import Layout from '../components/Layout';
import { mockProgressData } from '../data/mockData';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
} from 'recharts';

const C = {
  pink: '#FF2D78', teal: '#00D9D9', lime: '#AAFF00',
  yellow: '#FFD700', lilac: '#C084FC', dark: '#1A1A1A',
  white: '#FFFFFF', bg: '#FAFAF8',
};
const df = "'Fredoka One', 'Inter', sans-serif";
const bf = "'Inter', sans-serif";

const tooltipStyle = {
  contentStyle: { background: C.white, border: `2px solid ${C.dark}`, borderRadius: '10px', fontFamily: bf, fontSize: '12px', color: C.dark },
  cursor: { fill: `${C.lilac}22` },
};

const statCards = [
  { icon: '📚', label: 'Documenti caricati', key: 'documentsUploaded', color: C.teal, rotate: 'rotate(-1deg)' },
  { icon: '⏱️', label: 'Ore totali studiate', key: 'totalHoursStudied', suffix: 'h', color: C.pink, rotate: 'rotate(1deg)' },
  { icon: '🃏', label: 'Flashcard create', key: 'flashcardsCreated', color: C.yellow, rotate: 'rotate(-0.5deg)' },
  { icon: '📝', label: 'Quiz completati', key: 'quizCompleted', color: C.lime, rotate: 'rotate(0.5deg)' },
  { icon: '✅', label: 'Argomenti completati', key: 'topicsCompleted', color: C.lilac, rotate: 'rotate(-1deg)', extra: 'totalTopics' },
  { icon: '🔥', label: 'Streak record', key: 'streakRecord', suffix: ' giorni', color: C.teal, rotate: 'rotate(1deg)' },
];

const strengthColors = [
  { threshold: 70, color: C.lime, label: 'Forte (≥70%)' },
  { threshold: 45, color: C.yellow, label: 'Medio (45-70%)' },
  { threshold: 0,  color: C.pink,  label: 'Da migliorare (<45%)' },
];

function getStrengthColor(strength: number) {
  for (const sc of strengthColors) {
    if (strength >= sc.threshold) return sc.color;
  }
  return C.pink;
}

export default function Progress() {
  const { weeklyHours, quizResults, topicStrength, globalStats } = mockProgressData;

  return (
    <Layout title="Progressi 📊" subtitle="Il tuo percorso di studio">
      {/* Global stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '28px' }}>
        {statCards.map((stat, i) => {
          const raw = (globalStats as Record<string, number>)[stat.key];
          const value = stat.extra
            ? `${raw}/${(globalStats as Record<string, number>)[stat.extra]}`
            : `${raw}${stat.suffix ?? ''}`;
          return (
            <div
              key={i}
              style={{
                background: stat.color, border: `3px solid ${C.dark}`, borderRadius: '18px',
                padding: '20px', display: 'flex', alignItems: 'center', gap: '14px',
                transform: stat.rotate, boxShadow: `5px 5px 0px ${C.dark}`,
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) translateY(-4px)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = `7px 7px 0px ${C.dark}`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.transform = stat.rotate;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `5px 5px 0px ${C.dark}`;
              }}
            >
              <span style={{ fontSize: '32px' }}>{stat.icon}</span>
              <div>
                <p style={{ fontFamily: df, fontSize: '28px', color: C.dark, lineHeight: 1 }}>{value}</p>
                <p style={{ fontFamily: bf, color: 'rgba(0,0,0,0.55)', fontSize: '12px', marginTop: '3px', fontWeight: 600 }}>{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Weekly hours chart */}
        <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '18px', padding: '22px', boxShadow: `5px 5px 0px ${C.teal}` }}>
          <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '16px' }}>
            ✦ ORE DI STUDIO — SETTIMANA
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyHours} barSize={28}>
              <XAxis dataKey="day" tick={{ fill: '#888', fontSize: 12, fontFamily: bf }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#888', fontSize: 11, fontFamily: bf }} axisLine={false} tickLine={false} width={24} />
              <Tooltip {...tooltipStyle} formatter={(v) => [`${v}h`, 'Ore studio']} />
              <Bar dataKey="ore" fill={C.teal} radius={[6, 6, 0, 0]} stroke={C.dark} strokeWidth={2} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quiz results chart */}
        <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '18px', padding: '22px', boxShadow: `5px 5px 0px ${C.lime}` }}>
          <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '16px' }}>
            ✦ RISULTATI QUIZ NEL TEMPO
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={quizResults}>
              <CartesianGrid stroke="#F0F0EC" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: '#888', fontSize: 11, fontFamily: bf }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#888', fontSize: 11, fontFamily: bf }} axisLine={false} tickLine={false} width={28} />
              <Tooltip {...tooltipStyle} formatter={(v) => [`${v}%`, 'Punteggio']} />
              <Line type="monotone" dataKey="score" stroke={C.pink} strokeWidth={3} dot={{ fill: C.pink, r: 5, stroke: C.dark, strokeWidth: 2 }} activeDot={{ r: 7, fill: C.pink, stroke: C.dark, strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Topic strength */}
      <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '18px', padding: '24px', boxShadow: `5px 5px 0px ${C.yellow}` }}>
        <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '22px' }}>
          ✦ ARGOMENTI PER FORZA
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {topicStrength.map((topic, i) => {
            const color = getStrengthColor(topic.strength);
            return (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontFamily: bf, fontSize: '14px', color: C.dark, fontWeight: 500 }}>{topic.topic}</span>
                  <span
                    style={{
                      fontFamily: df, fontSize: '14px', color: C.dark,
                      background: color, border: `2px solid ${C.dark}`,
                      borderRadius: '8px', padding: '2px 10px',
                    }}
                  >
                    {topic.strength}%
                  </span>
                </div>
                <div style={{ background: '#E8E8E8', borderRadius: '8px', height: '12px', border: `2px solid ${C.dark}` }}>
                  <div
                    style={{
                      background: color,
                      width: `${topic.strength}%`,
                      height: '100%',
                      borderRadius: '6px',
                      transition: 'width 0.5s ease',
                      boxShadow: topic.strength > 20 ? `inset 0 -2px 0 rgba(0,0,0,0.15)` : 'none',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '22px', paddingTop: '18px', borderTop: `2px solid #F0F0EC`, flexWrap: 'wrap' }}>
          {strengthColors.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '14px', height: '14px', borderRadius: '4px', background: item.color, border: `2px solid ${C.dark}` }} />
              <span style={{ fontFamily: bf, color: '#666', fontSize: '12px', fontWeight: 500 }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
