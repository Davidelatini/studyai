import { useState } from 'react';
import Layout from '../components/Layout';
import { Rocket, RotateCcw, CheckCircle, XCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const C = {
  pink: '#FF2D78', teal: '#00D9D9', lime: '#AAFF00',
  yellow: '#FFD700', lilac: '#C084FC', dark: '#1A1A1A',
  white: '#FFFFFF', bg: '#FAFAF8',
};
const df = "'Fredoka One', 'Inter', sans-serif";
const bf = "'Inter', sans-serif";

interface Question {
  domanda: string;
  opzioni: string[];
  corretta: number;
  spiegazione: string;
}

const mockQuestions: Question[] = [
  { domanda: "Qual è il principale elemento che distingue il contratto dall'atto unilaterale?", opzioni: ["La forma scritta", "La presenza di almeno due parti", "Il pagamento di un corrispettivo", "La registrazione notarile"], corretta: 1, spiegazione: "Il contratto è un accordo tra due o più parti (art. 1321 c.c.), mentre l'atto unilaterale proviene da una sola parte." },
  { domanda: "Quando si perfeziona il contratto tra assenti?", opzioni: ["Quando il proponente invia la proposta", "Quando l'accettazione giunge a conoscenza del proponente", "Quando l'accettante spedisce la risposta", "Quando entrambe le parti firmano"], corretta: 1, spiegazione: "Ai sensi dell'art. 1326 c.c., il contratto si conclude nel momento in cui il proponente ha conoscenza dell'accettazione (teoria della cognizione)." },
  { domanda: "L'errore vizio del consenso deve essere:", opzioni: ["Qualsiasi tipo di errore", "Solo errore di diritto", "Essenziale e riconoscibile dalla controparte", "Indotto dall'altra parte"], corretta: 2, spiegazione: "L'art. 1428 c.c. stabilisce che l'errore è causa di annullamento se è essenziale e riconoscibile dall'altro contraente." },
  { domanda: "La prescrizione ordinaria del diritto al risarcimento del danno aquiliano è di:", opzioni: ["1 anno", "2 anni", "5 anni", "10 anni"], corretta: 2, spiegazione: "Il termine di prescrizione per i diritti derivanti da fatto illecito è di 5 anni dal giorno in cui il fatto si è verificato (art. 2947 c.c.)." },
  { domanda: "Cosa si intende per 'caparra confirmatoria'?", opzioni: ["Una penale anticipata", "Una somma versata a conferma del contratto, imputabile o trattenuta in caso di inadempimento", "Un deposito cauzionale rimborsabile", "Un anticipo sul prezzo finale"], corretta: 1, spiegazione: "La caparra confirmatoria (art. 1385 c.c.): in caso di inadempimento del versante, l'altra parte la trattiene; se chi l'ha ricevuta è inadempiente, deve restituire il doppio." },
];

type Phase = 'setup' | 'quiz' | 'result';

export default function Quiz() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState<'Facile' | 'Media' | 'Difficile'>('Difficile');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const startQuiz = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const shuffled = [...mockQuestions].sort(() => Math.random() - 0.5).slice(0, Math.min(numQuestions, mockQuestions.length));
      setQuestions(shuffled);
      setAnswers(new Array(shuffled.length).fill(null));
      setCurrentQ(0); setSelected(null); setConfirmed(false);
      setPhase('quiz'); setIsGenerating(false);
    }, 1500);
  };

  const confirmAnswer = () => {
    if (selected === null) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = selected;
    setAnswers(newAnswers); setConfirmed(true);
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) { setCurrentQ(q => q + 1); setSelected(null); setConfirmed(false); }
    else setPhase('result');
  };

  const score = answers.filter((a, i) => a === questions[i]?.corretta).length;
  const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const getGrade = () => {
    if (percentage >= 90) return { label: 'Eccellente! 🏆', color: C.lime };
    if (percentage >= 70) return { label: 'Ottimo! 🎉', color: C.teal };
    if (percentage >= 50) return { label: 'Discreto 📚', color: C.yellow };
    return { label: 'Da migliorare 💪', color: C.pink };
  };

  const pieData = [
    { name: 'Corrette', value: score, color: C.lime },
    { name: 'Sbagliate', value: questions.length - score, color: C.pink },
  ];

  return (
    <Layout title="Quiz 📝" subtitle="Verifica la tua preparazione">
      {phase === 'setup' && (
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '20px', padding: '28px', boxShadow: `6px 6px 0px ${C.lilac}` }}>
            <h3 style={{ fontFamily: df, fontSize: '22px', color: C.dark, marginBottom: '24px' }}>Configura il Quiz</h3>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Argomento</label>
              <select style={{ width: '100%', background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '11px 14px', fontFamily: bf, color: C.dark, fontSize: '14px', outline: 'none' }}>
                <option>Diritto Privato — Contratti</option>
                <option>Diritto Privato — Responsabilità Civile</option>
                <option>Diritto Privato — Diritti Reali</option>
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Numero domande</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[5, 10, 15, 20].map(n => (
                  <button
                    key={n}
                    onClick={() => setNumQuestions(n)}
                    style={{
                      flex: 1, background: numQuestions === n ? C.dark : C.bg,
                      border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '10px',
                      fontFamily: df, color: numQuestions === n ? C.teal : '#888',
                      fontSize: '16px', cursor: 'pointer',
                      boxShadow: numQuestions === n ? `3px 3px 0px ${C.teal}` : 'none',
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '28px' }}>
              <label style={{ fontFamily: bf, color: '#555', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>Difficoltà</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {(['Facile', 'Media', 'Difficile'] as const).map((d, i) => {
                  const colors = [C.lime, C.yellow, C.pink];
                  const active = difficulty === d;
                  return (
                    <label
                      key={d}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer',
                        fontFamily: df, color: C.dark, fontSize: '14px', flex: 1, justifyContent: 'center',
                        background: active ? colors[i] : C.bg,
                        border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '10px',
                        boxShadow: active ? `3px 3px 0px ${C.dark}` : 'none',
                      }}
                    >
                      <input type="radio" name="diff" checked={active} onChange={() => setDifficulty(d)} style={{ accentColor: colors[i] }} />
                      {d}
                    </label>
                  );
                })}
              </div>
            </div>

            <button
              onClick={startQuiz}
              disabled={isGenerating}
              style={{
                width: '100%', background: isGenerating ? '#888' : C.dark,
                border: `3px solid ${C.dark}`, borderRadius: '14px', padding: '16px',
                fontFamily: df, color: C.lime, fontSize: '18px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                cursor: isGenerating ? 'wait' : 'pointer',
                boxShadow: isGenerating ? 'none' : `5px 5px 0px ${C.lime}`,
              }}
            >
              {isGenerating ? (
                <>
                  <div style={{ width: '18px', height: '18px', border: `2.5px solid ${C.lime}40`, borderTop: `2.5px solid ${C.lime}`, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                  Generando quiz con AI...
                </>
              ) : (
                <><Rocket size={18} /> Genera Quiz con AI</>
              )}
            </button>
          </div>
        </div>
      )}

      {phase === 'quiz' && questions.length > 0 && (
        <div style={{ maxWidth: '620px', margin: '0 auto' }}>
          {/* Progress bar */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontFamily: df, color: C.dark, fontSize: '14px' }}>Domanda {currentQ + 1}/{questions.length}</span>
              <span style={{ fontFamily: df, color: C.lime, fontSize: '14px', background: C.dark, border: `2px solid ${C.dark}`, borderRadius: '8px', padding: '2px 10px' }}>{score} ✓</span>
            </div>
            <div style={{ background: '#E8E8E8', borderRadius: '6px', height: '10px', border: `2px solid ${C.dark}` }}>
              <div style={{ background: `linear-gradient(90deg, ${C.teal}, ${C.lime})`, width: `${(currentQ / questions.length) * 100}%`, height: '100%', borderRadius: '5px', transition: 'width 0.3s ease' }} />
            </div>
          </div>

          <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '20px', padding: '28px', marginBottom: '16px', boxShadow: `5px 5px 0px ${C.lilac}` }}>
            <p style={{ fontFamily: df, fontSize: '18px', color: C.dark, lineHeight: '1.4', marginBottom: '24px' }}>
              {questions[currentQ].domanda}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {questions[currentQ].opzioni.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect = questions[currentQ].corretta === i;
                let bg = C.bg;
                let border = C.dark;
                let shadow = 'transparent';
                if (confirmed) {
                  if (isCorrect) { bg = C.lime; shadow = C.dark; }
                  else if (isSelected && !isCorrect) { bg = C.pink; shadow = C.dark; }
                } else if (isSelected) {
                  bg = C.teal; shadow = C.dark;
                }
                return (
                  <button
                    key={i}
                    onClick={() => !confirmed && setSelected(i)}
                    style={{
                      background: bg, border: `2.5px solid ${border}`, borderRadius: '12px',
                      padding: '13px 16px', fontFamily: bf, color: C.dark,
                      fontSize: '14px', textAlign: 'left', cursor: confirmed ? 'default' : 'pointer',
                      display: 'flex', alignItems: 'center', gap: '12px',
                      boxShadow: shadow !== 'transparent' ? `3px 3px 0px ${shadow}` : 'none',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: C.dark, border: `2px solid ${C.dark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: df, fontSize: '13px', color: bg === C.dark ? C.white : bg === C.bg ? C.white : C.dark, flexShrink: 0 }}>
                      {['A', 'B', 'C', 'D'][i]}
                    </span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {confirmed && isCorrect && <CheckCircle size={16} color={C.dark} style={{ marginLeft: 'auto', flexShrink: 0 }} />}
                    {confirmed && isSelected && !isCorrect && <XCircle size={16} color={C.dark} style={{ marginLeft: 'auto', flexShrink: 0 }} />}
                  </button>
                );
              })}
            </div>

            {confirmed && (
              <div style={{ marginTop: '16px', background: questions[currentQ].corretta === selected ? C.lime : `${C.pink}33`, border: `2.5px solid ${C.dark}`, borderRadius: '12px', padding: '14px' }}>
                <p style={{ fontFamily: df, color: C.dark, fontSize: '15px', marginBottom: '6px' }}>
                  {questions[currentQ].corretta === selected ? '✅ Corretto!' : `❌ Risposta corretta: ${['A', 'B', 'C', 'D'][questions[currentQ].corretta]}`}
                </p>
                <p style={{ fontFamily: bf, color: '#444', fontSize: '13px', lineHeight: '1.5' }}>{questions[currentQ].spiegazione}</p>
              </div>
            )}
          </div>

          <button
            onClick={confirmed ? nextQuestion : confirmAnswer}
            disabled={selected === null}
            style={{
              width: '100%', background: selected === null ? '#E0E0E0' : C.dark,
              border: `3px solid ${selected === null ? '#CCCCCC' : C.dark}`, borderRadius: '14px', padding: '15px',
              fontFamily: df, color: selected === null ? '#AAAAAA' : C.lime,
              fontSize: '17px', cursor: selected === null ? 'not-allowed' : 'pointer',
              boxShadow: selected === null ? 'none' : `5px 5px 0px ${C.lime}`,
            }}
          >
            {confirmed ? (currentQ === questions.length - 1 ? 'Vedi risultati →' : 'Prossima domanda →') : 'Conferma risposta →'}
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div style={{ maxWidth: '580px', margin: '0 auto' }}>
          {/* Score card */}
          <div style={{ background: getGrade().color, border: `3px solid ${C.dark}`, borderRadius: '20px', padding: '28px', textAlign: 'center', marginBottom: '20px', boxShadow: `6px 6px 0px ${C.dark}` }}>
            <p style={{ fontFamily: df, fontSize: '72px', color: C.dark, lineHeight: 1, marginBottom: '4px', textShadow: `3px 3px 0px rgba(0,0,0,0.1)` }}>
              {score}/{questions.length}
            </p>
            <p style={{ fontFamily: df, fontSize: '22px', color: C.dark, marginBottom: '4px' }}>{getGrade().label}</p>
            <p style={{ fontFamily: bf, color: 'rgba(0,0,0,0.6)', fontSize: '15px', marginBottom: '20px' }}>{percentage}% di risposte corrette</p>
            <ResponsiveContainer width="100%" height={130}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} stroke={C.dark} strokeWidth={2} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v} domande`]} contentStyle={{ background: C.white, border: `2px solid ${C.dark}`, borderRadius: '8px', fontFamily: bf }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px' }}>
              <span style={{ fontFamily: df, color: C.dark, fontSize: '14px' }}>✅ {score} corrette</span>
              <span style={{ fontFamily: df, color: C.dark, fontSize: '14px' }}>❌ {questions.length - score} sbagliate</span>
            </div>
          </div>

          {/* Wrong answers */}
          {questions.some((q, i) => answers[i] !== q.corretta) && (
            <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '18px', padding: '22px', marginBottom: '16px', boxShadow: `5px 5px 0px ${C.pink}` }}>
              <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '14px' }}>
                ✦ DOMANDE SBAGLIATE
              </p>
              {questions.map((q, i) => answers[i] !== q.corretta && (
                <div key={i} style={{ background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '12px', padding: '14px', marginBottom: '8px', borderLeft: `6px solid ${C.pink}` }}>
                  <p style={{ fontFamily: bf, fontSize: '13px', color: '#444', marginBottom: '6px' }}>{q.domanda}</p>
                  <p style={{ fontFamily: df, fontSize: '13px', color: C.dark }}>✅ {q.opzioni[q.corretta]}</p>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => { setPhase('setup'); setAnswers([]); }}
              style={{ flex: 1, background: C.white, border: `3px solid ${C.dark}`, borderRadius: '14px', padding: '14px', fontFamily: df, color: C.dark, fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', boxShadow: `4px 4px 0px ${C.dark}` }}
            >
              <RotateCcw size={16} /> Rifai Quiz
            </button>
            <button
              style={{ flex: 1, background: C.teal, border: `3px solid ${C.dark}`, borderRadius: '14px', padding: '14px', fontFamily: df, color: C.dark, fontSize: '16px', cursor: 'pointer', boxShadow: `4px 4px 0px ${C.dark}` }}
            >
              📚 Studia argomenti deboli
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
