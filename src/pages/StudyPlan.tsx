import { useState } from 'react';
import Layout from '../components/Layout';
import { mockCalendarDays, mockStudyPlan } from '../data/mockData';
import { ChevronLeft, ChevronRight, CheckCircle, Rocket, Info } from 'lucide-react';

const C = {
  pink: '#FF2D78', teal: '#00D9D9', lime: '#AAFF00',
  yellow: '#FFD700', lilac: '#C084FC', dark: '#1A1A1A',
  white: '#FFFFFF', bg: '#FAFAF8',
};
const df = "'Fredoka One', 'Inter', sans-serif";
const bf = "'Inter', sans-serif";

const card = (shadow = C.teal) => ({
  background: C.white,
  border: `3px solid ${C.dark}`,
  borderRadius: '18px',
  padding: '22px',
  boxShadow: `5px 5px 0px ${shadow}`,
});

const months = ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'];

const dayColors: Record<string, string> = {
  completed: C.lime,
  today: C.pink,
  future: '#E0E0E0',
  skipped: '#FF6B6B',
};

export default function StudyPlan() {
  const [hasPlan] = useState(true);
  const [wizardStep, setWizardStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState<number | null>(15);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const today = new Date();

  if (!hasPlan) {
    return (
      <Layout title="Piano di Studio" subtitle="Crea il tuo piano personalizzato">
        <WizardSetup step={wizardStep} onNext={() => setWizardStep(s => Math.min(s + 1, 3))} onBack={() => setWizardStep(s => Math.max(s - 1, 1))} />
      </Layout>
    );
  }

  const selectedDayData = selectedDay !== null ? mockCalendarDays[selectedDay] : null;

  return (
    <Layout title="Piano di Studio" subtitle="Diritto Privato — esame tra 23 giorni">
      {/* Progress bar */}
      <div style={{ ...card(C.teal), marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <p style={{ fontFamily: df, fontSize: '18px', color: C.dark }}>
            Progresso: {mockStudyPlan.progress}% completato
          </p>
          <span
            style={{
              fontFamily: df, fontSize: '14px',
              background: C.dark, color: C.lime,
              padding: '4px 12px', borderRadius: '100px',
              border: `2px solid ${C.dark}`,
            }}
          >
            {mockStudyPlan.completedTopics}/{mockStudyPlan.totalTopics} argomenti
          </span>
        </div>
        <div style={{ background: '#E8E8E8', borderRadius: '8px', height: '12px', border: `2px solid ${C.dark}` }}>
          <div
            style={{
              background: `linear-gradient(90deg, ${C.teal}, ${C.lime})`,
              width: `${mockStudyPlan.progress}%`,
              height: '100%',
              borderRadius: '6px',
              transition: 'width 0.5s ease',
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: '16px', marginTop: '14px', flexWrap: 'wrap' }}>
          {[
            { color: C.lime, label: 'Completato', border: `2px solid ${C.dark}` },
            { color: C.pink, label: 'Oggi', border: `2px solid ${C.dark}` },
            { color: '#E0E0E0', label: 'Futuro', border: `2px solid ${C.dark}` },
            { color: '#FF6B6B', label: 'Saltato', border: `2px solid ${C.dark}` },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', background: item.color, borderRadius: '4px', border: item.border }} />
              <span style={{ fontFamily: bf, color: '#555', fontSize: '12px', fontWeight: 500 }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '20px' }}>
        {/* Calendar */}
        <div style={card(C.lilac)}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h3 style={{ fontFamily: df, fontSize: '20px', color: C.dark }}>
              {months[currentMonth]} {today.getFullYear()}
            </h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { icon: <ChevronLeft size={14} />, onClick: () => setCurrentMonth(m => Math.max(m - 1, 0)) },
                { icon: <ChevronRight size={14} />, onClick: () => setCurrentMonth(m => Math.min(m + 1, 11)) },
              ].map((btn, i) => (
                <button
                  key={i}
                  onClick={btn.onClick}
                  style={{
                    background: C.dark, border: `2px solid ${C.dark}`, borderRadius: '8px',
                    padding: '6px', color: C.white, cursor: 'pointer',
                    boxShadow: `2px 2px 0px ${C.teal}`,
                    display: 'flex', alignItems: 'center',
                  }}
                >
                  {btn.icon}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
            {['L','M','M','G','V','S','D'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center', fontFamily: df, color: '#999', fontSize: '13px', padding: '4px' }}>{d}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {mockCalendarDays.map((day, i) => {
              const isSelected = selectedDay === i;
              const color = dayColors[day.status] || '#E0E0E0';
              return (
                <div
                  key={i}
                  onClick={() => setSelectedDay(i)}
                  style={{
                    aspectRatio: '1',
                    borderRadius: '8px',
                    background: isSelected ? color : `${color}88`,
                    border: isSelected ? `2.5px solid ${C.dark}` : `1.5px solid ${color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: isSelected ? `2px 2px 0px ${C.dark}` : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span style={{ fontSize: '12px', fontFamily: bf, fontWeight: isSelected ? 700 : 400, color: C.dark }}>
                    {day.date.getDate()}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div>
          {selectedDayData ? (
            <div style={{ ...card(C.pink), marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: dayColors[selectedDayData.status], border: `2px solid ${C.dark}` }} />
                <p style={{ fontFamily: bf, fontSize: '13px', color: '#666' }}>
                  {selectedDayData.date.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
              </div>
              <h3 style={{ fontFamily: df, fontSize: '18px', color: C.dark, marginBottom: '6px' }}>
                {selectedDayData.topic}
              </h3>
              <p style={{ fontFamily: bf, color: '#666', fontSize: '13px', marginBottom: '14px' }}>
                ⏱️ {selectedDayData.hours} ore pianificate
              </p>
              <div style={{ background: C.bg, borderRadius: '10px', padding: '12px', marginBottom: '14px', border: `2px solid ${C.dark}` }}>
                <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 600, letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '10px' }}>Capitoli previsti</p>
                {['Introduzione teorica', 'Casi pratici', 'Esercizi di verifica'].map((c, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: C.teal, border: `1.5px solid ${C.dark}`, flexShrink: 0 }} />
                    <span style={{ fontFamily: bf, fontSize: '13px', color: '#444' }}>{c}</span>
                  </div>
                ))}
              </div>
              {selectedDayData.status !== 'completed' ? (
                <button
                  style={{
                    width: '100%', background: C.dark, color: C.lime,
                    border: `2.5px solid ${C.dark}`, borderRadius: '10px',
                    padding: '11px', fontFamily: df, fontSize: '15px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '8px', cursor: 'pointer', boxShadow: `3px 3px 0px ${C.lime}`,
                  }}
                >
                  <CheckCircle size={15} /> Segna come completato
                </button>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: df, color: C.dark, fontSize: '15px' }}>
                  <CheckCircle size={16} color={C.lime} /> Completato ✅
                </div>
              )}
            </div>
          ) : (
            <div style={{ ...card(C.yellow), textAlign: 'center', marginBottom: '16px' }}>
              <Info size={32} color="#CCCCCC" style={{ margin: '0 auto 10px' }} />
              <p style={{ fontFamily: bf, color: '#888', fontSize: '14px' }}>Seleziona un giorno per vedere i dettagli</p>
            </div>
          )}

          {/* Weekly schedule */}
          <div style={card(C.yellow)}>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '14px' }}>
              ✦ SETTIMANA CORRENTE
            </p>
            {mockStudyPlan.weeklySchedule.map((day, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  borderBottom: i < 6 ? `1px solid #F0F0EC` : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontFamily: df, color: '#999', fontSize: '13px', width: '28px' }}>{day.day}</span>
                  <span style={{ fontFamily: bf, color: day.completed ? C.dark : day.hours === 0 ? '#CCCCCC' : '#444', fontSize: '13px', fontWeight: day.completed ? 600 : 400 }}>
                    {day.topic}
                  </span>
                </div>
                {day.completed ? (
                  <CheckCircle size={14} color={C.lime} />
                ) : day.hours > 0 ? (
                  <span style={{ fontFamily: df, fontSize: '12px', background: C.yellow, border: `2px solid ${C.dark}`, borderRadius: '6px', padding: '1px 8px', color: C.dark }}>{day.hours}h</span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

function WizardSetup({ step, onNext, onBack }: { step: number; onNext: () => void; onBack: () => void }) {
  const stepColors = [C.teal, C.pink, C.lime];
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      {/* Steps */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
        {[1, 2, 3].map(s => (
          <div
            key={s}
            style={{
              flex: 1, height: '8px', borderRadius: '4px',
              background: s <= step ? stepColors[s - 1] : '#E0E0E0',
              border: `2px solid ${C.dark}`,
              transition: 'background 0.3s ease',
            }}
          />
        ))}
      </div>

      <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '20px', padding: '28px', boxShadow: `6px 6px 0px ${stepColors[step - 1]}` }}>
        {step === 1 && (
          <div>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', marginBottom: '8px' }}>✦ STEP 1 DI 3</p>
            <h2 style={{ fontFamily: df, fontSize: '22px', color: C.dark, marginBottom: '24px' }}>Il tuo obiettivo</h2>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Cosa devi studiare?</label>
              <input defaultValue="Diritto Privato" style={{ width: '100%', background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '11px 14px', color: C.dark, fontFamily: bf, fontSize: '14px', outline: 'none' }} />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Data dell'esame</label>
              <input type="date" style={{ width: '100%', background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '11px 14px', color: C.dark, fontFamily: bf, fontSize: '14px', outline: 'none' }} />
            </div>
            <div style={{ background: C.teal, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '10px 14px' }}>
              <p style={{ fontFamily: df, fontSize: '14px', color: C.dark }}>📅 Hai <strong>23 giorni</strong> disponibili</p>
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', marginBottom: '8px' }}>✦ STEP 2 DI 3</p>
            <h2 style={{ fontFamily: df, fontSize: '22px', color: C.dark, marginBottom: '24px' }}>Le tue disponibilità</h2>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Ore al giorno: <span style={{ color: C.pink, fontFamily: df }}>3h</span></label>
              <input type="range" min="1" max="8" defaultValue="3" style={{ width: '100%', accentColor: C.pink, height: '6px' }} />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Giorni di riposo</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['L','M','M','G','V','S','D'].map((d, i) => (
                  <label key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked={i === 6} style={{ accentColor: C.pink }} />
                    <span style={{ fontFamily: bf, color: '#666', fontSize: '12px' }}>{d}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Difficoltà materia</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {['Facile', 'Media', 'Difficile'].map((d, i) => (
                  <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontFamily: bf, color: '#555', fontSize: '13px', flex: 1, justifyContent: 'center', background: i === 2 ? C.pink : C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '10px' }}>
                    <input type="radio" name="difficulty" defaultChecked={i === 2} style={{ accentColor: C.pink }} />
                    {d}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
        {step === 3 && (
          <div>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', marginBottom: '8px' }}>✦ STEP 3 DI 3</p>
            <h2 style={{ fontFamily: df, fontSize: '22px', color: C.dark, marginBottom: '8px' }}>Carica materiali</h2>
            <p style={{ fontFamily: bf, color: '#555', fontSize: '13px', marginBottom: '16px' }}>
              Hai già caricato <span style={{ fontFamily: df, color: C.pink }}>3 documenti</span> nel Repository
            </p>
            {['Diritto Privato - Manuale', 'Slides Lezioni', 'Appunti Procedura'].map((doc, i) => (
              <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', marginBottom: '8px', cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked style={{ accentColor: C.teal }} />
                <span style={{ fontFamily: bf, color: C.dark, fontSize: '13px' }}>{doc}</span>
              </label>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
          {step > 1 ? (
            <button onClick={onBack} style={{ background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '11px 20px', fontFamily: df, color: C.dark, fontSize: '15px', cursor: 'pointer' }}>
              ← Indietro
            </button>
          ) : <div />}
          <button
            onClick={onNext}
            style={{
              background: C.dark, border: `2.5px solid ${C.dark}`, borderRadius: '10px',
              padding: '11px 24px', fontFamily: df, color: stepColors[step - 1],
              fontSize: '15px', cursor: 'pointer',
              boxShadow: `4px 4px 0px ${stepColors[step - 1]}`,
              display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            {step === 3 ? <><Rocket size={15} /> Genera Piano con AI</> : 'Avanti →'}
          </button>
        </div>
      </div>
    </div>
  );
}
