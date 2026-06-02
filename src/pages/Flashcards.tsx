import { useState } from 'react';
import Layout from '../components/Layout';
import { mockFlashcards } from '../data/mockData';
import { Plus, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

const C = {
  pink: '#FF2D78', teal: '#00D9D9', lime: '#AAFF00',
  yellow: '#FFD700', lilac: '#C084FC', dark: '#1A1A1A',
  white: '#FFFFFF', bg: '#FAFAF8',
};
const df = "'Fredoka One', 'Inter', sans-serif";
const bf = "'Inter', sans-serif";

interface Flashcard {
  id: string;
  front: string;
  back: string;
  nextReview: Date;
  difficulty: 'hard' | 'medium' | 'easy';
  subject: string;
}

const diffConfig = {
  hard:   { color: C.pink,   label: '😓 Difficile', next: 'domani',       shadow: C.pink },
  medium: { color: C.yellow, label: '😐 Ok',         next: 'tra 3 giorni', shadow: C.yellow },
  easy:   { color: C.lime,   label: '😊 Facile',     next: 'tra 7 giorni', shadow: C.lime },
};

export default function Flashcards() {
  const [cards, setCards] = useState<Flashcard[]>(mockFlashcards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [mode, setMode] = useState<'study' | 'list'>('study');
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  const dueCards = cards.filter(c => new Date(c.nextReview) <= new Date());
  const currentCard = dueCards[currentIndex] || cards[currentIndex];

  const handleFlip = () => {
    setIsFlipping(true);
    setTimeout(() => { setShowBack(b => !b); setIsFlipping(false); }, 150);
  };

  const handleDifficulty = (diff: 'hard' | 'medium' | 'easy') => {
    const daysMap = { hard: 1, medium: 3, easy: 7 };
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + daysMap[diff]);
    setCards(prev => prev.map(c => c.id === currentCard.id ? { ...c, difficulty: diff, nextReview: nextDate } : c));
    setShowBack(false);
    if (currentIndex < (dueCards.length || cards.length) - 1) setCurrentIndex(i => i + 1);
    else setCurrentIndex(0);
  };

  const generateMockCards = () => {
    const newCards: Flashcard[] = [
      { id: Date.now().toString(), front: "Cos'è il contratto preliminare?", back: "Un contratto con cui le parti si obbligano a stipulare un contratto definitivo (art. 1351 c.c.). È vincolante e la sua inadempienza può portare all'esecuzione in forma specifica (art. 2932 c.c.).", nextReview: new Date(), difficulty: 'medium', subject: 'Diritto Privato' },
      { id: (Date.now() + 1).toString(), front: "Definisci la mora del debitore", back: "Il ritardo nell'adempimento della prestazione dovuta, imputabile al debitore. Si costituisce con l'intimazione scritta del creditore (mora ex persona) o automaticamente nelle ipotesi dell'art. 1219 c.c. (mora ex re).", nextReview: new Date(), difficulty: 'hard', subject: 'Diritto Privato' },
    ];
    setCards(prev => [...prev, ...newCards]);
    setShowGenerateModal(false);
  };

  return (
    <Layout title="Flashcard 🃏" subtitle="Studia con lo spaced repetition">
      {/* Stats + controls */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
        {[
          { value: cards.length, label: 'card totali', color: C.teal },
          { value: dueCards.length, label: 'da ripassare oggi', color: C.yellow },
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              background: stat.color, border: `3px solid ${C.dark}`, borderRadius: '14px',
              padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '10px',
              boxShadow: `4px 4px 0px ${C.dark}`,
            }}
          >
            <span style={{ fontFamily: df, fontSize: '26px', color: C.dark }}>{stat.value}</span>
            <span style={{ fontFamily: bf, color: 'rgba(0,0,0,0.6)', fontSize: '13px' }}>{stat.label}</span>
          </div>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setMode(m => m === 'study' ? 'list' : 'study')}
            style={{
              background: C.white, border: `2.5px solid ${C.dark}`, borderRadius: '10px',
              padding: '10px 16px', fontFamily: df, color: C.dark, fontSize: '14px',
              cursor: 'pointer', boxShadow: `3px 3px 0px ${C.dark}`,
            }}
          >
            {mode === 'study' ? '📋 Lista' : '📚 Studia'}
          </button>
          <button
            onClick={() => setShowGenerateModal(true)}
            style={{
              background: C.dark, border: `2.5px solid ${C.dark}`, borderRadius: '10px',
              padding: '10px 16px', fontFamily: df, color: C.lilac, fontSize: '14px',
              display: 'flex', alignItems: 'center', gap: '6px',
              cursor: 'pointer', boxShadow: `3px 3px 0px ${C.lilac}`,
            }}
          >
            <Plus size={15} /> Genera da documento
          </button>
        </div>
      </div>

      {mode === 'study' && currentCard && (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          {/* Progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <button
              onClick={() => { setCurrentIndex(i => Math.max(i - 1, 0)); setShowBack(false); }}
              style={{ background: C.white, border: `2.5px solid ${C.dark}`, borderRadius: '8px', padding: '6px', color: C.dark, cursor: 'pointer', display: 'flex', alignItems: 'center', boxShadow: `2px 2px 0px ${C.dark}` }}
            >
              <ChevronLeft size={14} />
            </button>
            <div style={{ flex: 1, background: '#E8E8E8', borderRadius: '6px', height: '8px', border: `2px solid ${C.dark}` }}>
              <div style={{ background: `linear-gradient(90deg, ${C.teal}, ${C.lime})`, width: `${((currentIndex + 1) / cards.length) * 100}%`, height: '100%', borderRadius: '4px', transition: 'width 0.3s ease' }} />
            </div>
            <span style={{ fontFamily: df, color: C.dark, fontSize: '14px', whiteSpace: 'nowrap' }}>{currentIndex + 1}/{cards.length}</span>
            <button
              onClick={() => { setCurrentIndex(i => Math.min(i + 1, cards.length - 1)); setShowBack(false); }}
              style={{ background: C.white, border: `2.5px solid ${C.dark}`, borderRadius: '8px', padding: '6px', color: C.dark, cursor: 'pointer', display: 'flex', alignItems: 'center', boxShadow: `2px 2px 0px ${C.dark}` }}
            >
              <ChevronRight size={14} />
            </button>
          </div>

          {/* Flashcard */}
          <div
            onClick={handleFlip}
            style={{
              background: showBack ? C.teal : C.white,
              border: `3px solid ${C.dark}`,
              borderRadius: '20px',
              padding: '48px 36px',
              minHeight: '220px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              cursor: 'pointer',
              marginBottom: '20px',
              opacity: isFlipping ? 0 : 1,
              transform: isFlipping ? 'scale(0.97)' : 'scale(1)',
              transition: 'all 0.15s ease',
              boxShadow: showBack ? `6px 6px 0px ${C.dark}` : `6px 6px 0px ${C.teal}`,
            }}
          >
            <p style={{ fontFamily: bf, color: showBack ? 'rgba(0,0,0,0.5)' : '#AAAAAA', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '14px', fontWeight: 600 }}>
              {showBack ? 'RISPOSTA' : 'DOMANDA'}
            </p>
            <p style={{ fontFamily: showBack ? bf : df, fontSize: '18px', lineHeight: '1.6', color: C.dark, fontWeight: showBack ? 400 : 500 }}>
              {showBack ? currentCard.back : currentCard.front}
            </p>
            {!showBack && (
              <p style={{ fontFamily: bf, color: '#AAAAAA', fontSize: '12px', marginTop: '20px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RotateCcw size={12} /> Clicca per vedere la risposta
              </p>
            )}
          </div>

          {/* Difficulty buttons */}
          {showBack && (
            <div style={{ display: 'flex', gap: '10px' }}>
              {(['hard', 'medium', 'easy'] as const).map(diff => {
                const cfg = diffConfig[diff];
                return (
                  <button
                    key={diff}
                    onClick={() => handleDifficulty(diff)}
                    style={{
                      flex: 1, background: cfg.color, border: `3px solid ${C.dark}`,
                      borderRadius: '14px', padding: '12px', fontFamily: df, color: C.dark,
                      fontSize: '14px', cursor: 'pointer', textAlign: 'center',
                      boxShadow: `4px 4px 0px ${C.dark}`,
                      transition: 'transform 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px)'}
                    onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.transform = ''}
                  >
                    <div>{cfg.label}</div>
                    <div style={{ fontFamily: bf, fontSize: '11px', opacity: 0.7, marginTop: '3px', fontWeight: 600 }}>
                      Rivedi {cfg.next}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {mode === 'list' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {cards.map((c, i) => {
            const cfg = diffConfig[c.difficulty];
            const rotate = i % 3 === 0 ? 'rotate(-1deg)' : i % 3 === 1 ? 'rotate(1deg)' : 'rotate(0deg)';
            return (
              <div
                key={c.id}
                style={{
                  background: C.white, border: `3px solid ${C.dark}`, borderRadius: '16px',
                  padding: '18px', cursor: 'pointer', transform: rotate,
                  boxShadow: `4px 4px 0px ${cfg.color}`,
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                onClick={() => { setCurrentIndex(i); setMode('study'); setShowBack(false); }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) translateY(-4px)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `6px 6px 0px ${cfg.color}`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = rotate;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `4px 4px 0px ${cfg.color}`;
                }}
              >
                <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', marginBottom: '6px' }}>#{i + 1} · {c.subject}</p>
                <p style={{ fontFamily: df, fontSize: '14px', color: C.dark, marginBottom: '8px' }}>{c.front}</p>
                <p style={{ fontFamily: bf, fontSize: '12px', color: '#666', lineHeight: '1.5', marginBottom: '10px' }}>{c.back.substring(0, 100)}...</p>
                <span style={{ fontFamily: df, fontSize: '12px', background: cfg.color, border: `2px solid ${C.dark}`, color: C.dark, padding: '2px 10px', borderRadius: '8px' }}>
                  {c.difficulty === 'hard' ? 'Difficile' : c.difficulty === 'medium' ? 'Media' : 'Facile'}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Generate Modal */}
      {showGenerateModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ background: C.white, border: `3px solid ${C.dark}`, borderRadius: '20px', padding: '28px', width: '400px', boxShadow: `8px 8px 0px ${C.lilac}` }}>
            <h3 style={{ fontFamily: df, fontSize: '22px', color: C.dark, marginBottom: '8px' }}>Genera Flashcard</h3>
            <p style={{ fontFamily: bf, color: '#888', fontSize: '13px', marginBottom: '16px' }}>Seleziona documento di riferimento</p>
            <select style={{ width: '100%', background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '11px 14px', fontFamily: bf, color: C.dark, fontSize: '14px', marginBottom: '18px', outline: 'none' }}>
              <option>Diritto Privato - Manuale Completo</option>
              <option>Diritto Privato - Slides Lezioni</option>
              <option>Appunti Procedura Civile</option>
            </select>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setShowGenerateModal(false)} style={{ flex: 1, background: C.bg, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '12px', fontFamily: df, color: C.dark, fontSize: '15px', cursor: 'pointer' }}>
                Annulla
              </button>
              <button onClick={generateMockCards} style={{ flex: 1, background: C.dark, border: `2.5px solid ${C.dark}`, borderRadius: '10px', padding: '12px', fontFamily: df, color: C.lilac, fontSize: '15px', cursor: 'pointer', boxShadow: `4px 4px 0px ${C.lilac}` }}>
                🤖 Genera 10 card
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
