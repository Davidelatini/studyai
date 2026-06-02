import { Link } from 'react-router-dom';
import { Sparkles, Brain, BarChart3, Zap, ArrowRight, CalendarDays, CreditCard } from 'lucide-react';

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

/* ── Reusable components ─────────────────────────────── */

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: C.dark,
        color: C.lime,
        fontFamily: bodyFont,
        fontWeight: 700,
        fontSize: '11px',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        padding: '7px 14px',
        borderRadius: '100px',
        border: `2px solid ${C.lime}`,
        animation: 'fadeInUp 0.5s ease both',
      }}
    >
      ✦ {children}
    </span>
  );
}

function StatChip({
  emoji,
  text,
  color,
  delay,
}: {
  emoji: string;
  text: string;
  color: string;
  delay: string;
}) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: C.white,
        border: `2.5px solid ${C.dark}`,
        borderRadius: '100px',
        padding: '8px 16px',
        fontFamily: bodyFont,
        fontWeight: 700,
        fontSize: '13px',
        color: C.dark,
        boxShadow: `3px 3px 0px ${color}`,
        animation: `chipBounce 3s ease-in-out ${delay} infinite`,
        cursor: 'default',
      }}
    >
      <span style={{ fontSize: '16px' }}>{emoji}</span>
      {text}
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  desc: string;
  bg: string;
  shadow: string;
  rotate: string;
  delay: string;
}

function FeatureCard({ icon: Icon, title, desc, bg, shadow, rotate, delay }: FeatureCardProps) {
  return (
    <div
      style={{
        background: bg,
        border: `3px solid ${C.dark}`,
        borderRadius: '20px',
        padding: '28px 24px',
        transform: rotate,
        boxShadow: `5px 5px 0px ${shadow}`,
        animation: `fadeInUp 0.6s ease ${delay} both`,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) translateY(-6px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = `8px 8px 0px ${shadow}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = rotate;
        (e.currentTarget as HTMLDivElement).style.boxShadow = `5px 5px 0px ${shadow}`;
      }}
    >
      <div
        style={{
          width: '52px',
          height: '52px',
          background: C.dark,
          borderRadius: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
          animation: `wiggle 4s ease-in-out ${delay} infinite`,
        }}
      >
        <Icon size={26} color={bg} />
      </div>
      <h3
        style={{
          fontFamily: displayFont,
          fontSize: '22px',
          color: C.dark,
          marginBottom: '8px',
          letterSpacing: '0.3px',
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: bodyFont,
          fontSize: '14px',
          color: '#444444',
          lineHeight: '1.6',
        }}
      >
        {desc}
      </p>
    </div>
  );
}

/* ── Main component ──────────────────────────────────── */

export default function Home() {
  return (
    <div
      style={{
        background: C.bg,
        minHeight: '100vh',
        color: C.dark,
        fontFamily: bodyFont,
        overflowX: 'hidden',
      }}
    >
      {/* ─── Decorative background blobs ─── */}
      <div aria-hidden style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-100px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${C.teal}22 0%, transparent 70%)`,
            animation: 'blobPulse 8s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '200px',
            left: '-120px',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${C.pink}18 0%, transparent 70%)`,
            animation: 'blobPulse 10s ease-in-out 2s infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '40%',
            width: '350px',
            height: '350px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${C.lilac}15 0%, transparent 70%)`,
            animation: 'blobPulse 12s ease-in-out 1s infinite',
          }}
        />
      </div>

      {/* ─── NAVBAR ─── */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(250,250,248,0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: `2px solid ${C.dark}`,
          padding: '0 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '68px',
        }}
      >
        {/* Logo */}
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
            }}
          >
            <Sparkles size={18} color={C.yellow} />
          </div>
          <span
            style={{
              fontFamily: displayFont,
              fontSize: '24px',
              color: C.dark,
              letterSpacing: '0.5px',
            }}
          >
            StudyAI
          </span>
        </div>

        {/* CTA */}
        <Link to="/dashboard">
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: C.dark,
              color: C.lime,
              fontFamily: displayFont,
              fontSize: '15px',
              padding: '10px 22px',
              borderRadius: '100px',
              border: `2px solid ${C.dark}`,
              cursor: 'pointer',
              transition: 'transform 0.15s, box-shadow 0.15s',
              boxShadow: `3px 3px 0px ${C.lime}`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = `5px 5px 0px ${C.lime}`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = '';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = `3px 3px 0px ${C.lime}`;
            }}
          >
            Dashboard <ArrowRight size={15} />
          </button>
        </Link>
      </nav>

      {/* ─── HERO ─── */}
      <section
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: 'calc(100vh - 68px)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'center',
          gap: '40px',
          padding: '60px 80px 80px',
          maxWidth: '1280px',
          margin: '0 auto',
        }}
      >
        {/* Left — text */}
        <div style={{ animation: 'slideInLeft 0.7s ease both' }}>
          <div style={{ marginBottom: '24px' }}>
            <Badge>AI-Powered Study Tool</Badge>
          </div>

          <h1
            style={{
              fontFamily: displayFont,
              fontSize: 'clamp(52px, 6vw, 80px)',
              lineHeight: '1.05',
              color: C.dark,
              marginBottom: '28px',
            }}
          >
            <span
              style={{
                display: 'block',
                WebkitTextStroke: `2px ${C.dark}`,
              }}
            >
              Studia meno.
            </span>
            <span
              style={{
                display: 'block',
                color: C.pink,
                WebkitTextStroke: `2px ${C.dark}`,
                textShadow: `4px 4px 0px ${C.dark}`,
              }}
            >
              Ricorda
            </span>
            <span
              style={{
                display: 'block',
                color: C.teal,
                WebkitTextStroke: `2px ${C.dark}`,
                textShadow: `4px 4px 0px ${C.dark}`,
              }}
            >
              di più.
            </span>
          </h1>

          <p
            style={{
              fontFamily: bodyFont,
              fontSize: '17px',
              color: '#555555',
              lineHeight: '1.7',
              maxWidth: '460px',
              marginBottom: '40px',
            }}
          >
            StudyAI crea il tuo piano di studio personalizzato, genera flashcard e quiz dal tuo
            materiale, e ti aiuta ad arrivare all'esame al top.
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
            <Link to="/dashboard">
              <button
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: C.pink,
                  color: C.white,
                  fontFamily: displayFont,
                  fontSize: '18px',
                  padding: '14px 32px',
                  borderRadius: '14px',
                  border: `3px solid ${C.dark}`,
                  cursor: 'pointer',
                  boxShadow: `5px 5px 0px ${C.dark}`,
                  animation: 'pulseGlow 2.5s ease-in-out infinite',
                  transition: 'transform 0.15s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = '';
                }}
              >
                Inizia ora <ArrowRight size={18} />
              </button>
            </Link>

            <a href="#come-funziona">
              <button
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'transparent',
                  color: C.dark,
                  fontFamily: displayFont,
                  fontSize: '18px',
                  padding: '14px 32px',
                  borderRadius: '14px',
                  border: `3px solid ${C.dark}`,
                  cursor: 'pointer',
                  boxShadow: `5px 5px 0px ${C.teal}`,
                  transition: 'transform 0.15s, box-shadow 0.15s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px)';
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = `7px 7px 0px ${C.teal}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = '';
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = `5px 5px 0px ${C.teal}`;
                }}
              >
                Come funziona?
              </button>
            </a>
          </div>

          {/* Stat chips */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <StatChip emoji="⚡" text="5 giorni di streak" color={C.yellow} delay="0s" />
            <StatChip emoji="🧠" text="12 argomenti appresi" color={C.teal} delay="0.3s" />
            <StatChip emoji="🎯" text="Esame tra 23 giorni" color={C.pink} delay="0.6s" />
          </div>
        </div>

        {/* Right — floating GIF */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'slideInRight 0.7s ease 0.2s both',
          }}
        >
          {/* Decorative circle behind */}
          <div
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${C.lilac}55, ${C.teal}33)`,
              border: `3px dashed ${C.lilac}`,
              animation: 'starSpin 20s linear infinite',
            }}
          />

          {/* GIF card */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              border: `4px solid ${C.dark}`,
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: `10px 10px 0px ${C.pink}, 16px 16px 0px ${C.dark}`,
              animation: 'float 5s ease-in-out infinite',
              background: C.white,
              width: '340px',
            }}
          >
            <img
              src="/assets/dynamic-young-woman-flying-among-gaming-characters-2.gif"
              alt="Studia con AI"
              style={{ width: '100%', display: 'block' }}
            />
          </div>

          {/* Floating decorative stars */}
          <div
            style={{
              position: 'absolute',
              top: '30px',
              right: '30px',
              fontFamily: displayFont,
              fontSize: '32px',
              animation: 'chipBounce 2s ease-in-out infinite',
              filter: `drop-shadow(2px 2px 0px ${C.dark})`,
            }}
          >
            ✦
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: '50px',
              left: '20px',
              fontFamily: displayFont,
              fontSize: '24px',
              animation: 'chipBounce 2.5s ease-in-out 0.5s infinite',
              color: C.pink,
              filter: `drop-shadow(2px 2px 0px ${C.dark})`,
            }}
          >
            ★
          </div>
          <div
            style={{
              position: 'absolute',
              top: '60%',
              right: '10px',
              fontFamily: displayFont,
              fontSize: '20px',
              animation: 'chipBounce 3s ease-in-out 1s infinite',
              color: C.teal,
            }}
          >
            ◆
          </div>

          {/* XP Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: '30px',
              right: '-20px',
              background: C.yellow,
              border: `3px solid ${C.dark}`,
              borderRadius: '16px',
              padding: '10px 16px',
              fontFamily: displayFont,
              fontSize: '14px',
              color: C.dark,
              boxShadow: `4px 4px 0px ${C.dark}`,
              animation: 'floatSlow 3s ease-in-out 1.5s infinite',
              zIndex: 3,
            }}
          >
            🏆 +250 XP oggi!
          </div>
        </div>
      </section>

      {/* ─── DIAGONAL DIVIDER ─── */}
      <div
        style={{
          width: '100%',
          height: '80px',
          background: C.dark,
          clipPath: 'polygon(0 0, 100% 0, 100% 60%, 0 100%)',
          marginBottom: '-20px',
        }}
      />

      {/* ─── FEATURES ─── */}
      <section
        id="come-funziona"
        style={{
          position: 'relative',
          zIndex: 1,
          background: C.dark,
          padding: '80px 80px 100px',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Section header */}
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div style={{ marginBottom: '16px' }}>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  color: C.teal,
                }}
              >
                ✦ COME FUNZIONA
              </span>
            </div>
            <h2
              style={{
                fontFamily: displayFont,
                fontSize: 'clamp(36px, 4vw, 56px)',
                color: C.white,
                lineHeight: '1.1',
              }}
            >
              Tutto quello che ti serve,{' '}
              <span
                style={{
                  color: C.lime,
                  WebkitTextStroke: `1px ${C.lime}`,
                }}
              >
                tutto in un posto.
              </span>
            </h2>
          </div>

          {/* Feature cards grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '28px',
              alignItems: 'start',
            }}
          >
            <FeatureCard
              icon={CalendarDays}
              title="Piano AI"
              desc="L'intelligenza artificiale analizza il tuo materiale e crea un piano di studio ottimizzato giorno per giorno."
              bg={C.teal}
              shadow={C.lime}
              rotate="rotate(-1.5deg)"
              delay="0s"
            />
            <FeatureCard
              icon={CreditCard}
              title="Flashcard Smart"
              desc="Flashcard generate automaticamente dai tuoi appunti con ripetizione spaziata per memorizzare più in fretta."
              bg={C.pink}
              shadow={C.yellow}
              rotate="rotate(1.5deg)"
              delay="0.1s"
            />
            <FeatureCard
              icon={Zap}
              title="Quiz Adattativi"
              desc="Quiz che si adattano al tuo livello, identificano i tuoi punti deboli e ti aiutano a colmarli."
              bg={C.lime}
              shadow={C.teal}
              rotate="rotate(-1deg)"
              delay="0.2s"
            />
            <FeatureCard
              icon={BarChart3}
              title="Analisi Progressi"
              desc="Dashboard completa con grafici, streak, XP e statistiche sulle tue sessioni di studio."
              bg={C.yellow}
              shadow={C.pink}
              rotate="rotate(1deg)"
              delay="0.3s"
            />
          </div>
        </div>
      </section>

      {/* ─── DIAGONAL DIVIDER (up) ─── */}
      <div
        style={{
          width: '100%',
          height: '80px',
          background: C.dark,
          clipPath: 'polygon(0 0, 100% 40%, 100% 100%, 0 100%)',
        }}
      />

      {/* ─── DASHBOARD PREVIEW ─── */}
      <section
        style={{
          position: 'relative',
          zIndex: 1,
          background: C.bg,
          padding: '80px 80px 100px',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '60px',
              alignItems: 'center',
            }}
          >
            {/* Left — text */}
            <div style={{ animation: 'slideInLeft 0.7s ease 0.2s both' }}>
              <div style={{ marginBottom: '16px' }}>
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    color: C.lilac,
                  }}
                >
                  ✦ DASHBOARD
                </span>
              </div>
              <h2
                style={{
                  fontFamily: displayFont,
                  fontSize: 'clamp(32px, 3.5vw, 52px)',
                  color: C.dark,
                  lineHeight: '1.1',
                  marginBottom: '20px',
                }}
              >
                La tua{' '}
                <span
                  style={{
                    color: C.lilac,
                    WebkitTextStroke: `1.5px ${C.dark}`,
                    textShadow: `3px 3px 0px ${C.dark}`,
                  }}
                >
                  command center
                </span>{' '}
                di studio.
              </h2>
              <p
                style={{
                  fontFamily: bodyFont,
                  fontSize: '16px',
                  color: '#555555',
                  lineHeight: '1.7',
                  marginBottom: '36px',
                }}
              >
                Tieni traccia del tuo esame, gestisci il piano settimanale, avvia sessioni di
                studio e vedi i tuoi progressi — tutto da un'unica schermata.
              </p>

              {/* Feature list */}
              {[
                { emoji: '📅', text: 'Countdown esame con barra progresso', color: C.teal },
                { emoji: '⚡', text: 'Sessione di studio del giorno', color: C.pink },
                { emoji: '📊', text: 'Statistiche e streak giornalieri', color: C.yellow },
                { emoji: '🗂️', text: 'Repository dei tuoi documenti', color: C.lilac },
              ].map((item) => (
                <div
                  key={item.text}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      background: item.color,
                      border: `2px solid ${C.dark}`,
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      flexShrink: 0,
                    }}
                  >
                    {item.emoji}
                  </div>
                  <span
                    style={{ fontFamily: bodyFont, fontSize: '15px', color: '#333', fontWeight: 500 }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}

              <div style={{ marginTop: '40px' }}>
                <Link to="/dashboard">
                  <button
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: C.lilac,
                      color: C.dark,
                      fontFamily: displayFont,
                      fontSize: '18px',
                      padding: '14px 32px',
                      borderRadius: '14px',
                      border: `3px solid ${C.dark}`,
                      cursor: 'pointer',
                      boxShadow: `5px 5px 0px ${C.dark}`,
                      transition: 'transform 0.15s',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.transform = '';
                    }}
                  >
                    Apri la Dashboard <ArrowRight size={18} />
                  </button>
                </Link>
              </div>
            </div>

            {/* Right — GIFs mosaic */}
            <div
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                animation: 'slideInRight 0.7s ease 0.3s both',
              }}
            >
              {/* Card 1 */}
              <div
                style={{
                  border: `3px solid ${C.dark}`,
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: `6px 6px 0px ${C.teal}`,
                  transform: 'rotate(-2deg)',
                  animation: 'floatSlow 4s ease-in-out infinite',
                  gridColumn: 'span 2',
                }}
              >
                <img
                  src="/assets/dynamic-virtual-office-setup-with-laptop-and-web-applications-2.gif"
                  alt="Dashboard preview"
                  style={{ width: '100%', display: 'block' }}
                />
              </div>

              {/* Card 2 */}
              <div
                style={{
                  border: `3px solid ${C.dark}`,
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: `6px 6px 0px ${C.pink}`,
                  transform: 'rotate(1.5deg)',
                  animation: 'floatSlow 5s ease-in-out 0.5s infinite',
                }}
              >
                <img
                  src="/assets/dynamic-man-working-in-online-support-service-via-laptop-1.gif"
                  alt="Supporto AI"
                  style={{ width: '100%', display: 'block' }}
                />
              </div>

              {/* Card 3 */}
              <div
                style={{
                  border: `3px solid ${C.dark}`,
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: `6px 6px 0px ${C.yellow}`,
                  transform: 'rotate(-1deg)',
                  animation: 'floatSlow 4.5s ease-in-out 1s infinite',
                }}
              >
                <img
                  src="/assets/reading-a-book-while-relaxing-on-a-chair-knowledge-and-hobby.gif"
                  alt="Studia e rilassati"
                  style={{ width: '100%', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section
        style={{
          position: 'relative',
          zIndex: 1,
          background: C.pink,
          border: `3px solid ${C.dark}`,
          margin: '0 80px 80px',
          borderRadius: '28px',
          padding: '60px 80px',
          textAlign: 'center',
          boxShadow: `8px 8px 0px ${C.dark}`,
          overflow: 'hidden',
        }}
      >
        {/* Decorative dots */}
        {['top-4 left-6', 'top-4 right-6', 'bottom-4 left-6', 'bottom-4 right-6'].map((pos, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: C.dark,
              top: i < 2 ? '16px' : 'auto',
              bottom: i >= 2 ? '16px' : 'auto',
              left: i % 2 === 0 ? '24px' : 'auto',
              right: i % 2 !== 0 ? '24px' : 'auto',
            }}
          />
        ))}

        <Brain
          size={48}
          color={C.white}
          style={{
            margin: '0 auto 16px',
            display: 'block',
            animation: 'wiggle 3s ease-in-out infinite',
          }}
        />
        <h2
          style={{
            fontFamily: displayFont,
            fontSize: 'clamp(30px, 4vw, 52px)',
            color: C.white,
            marginBottom: '16px',
            textShadow: `3px 3px 0px ${C.dark}`,
          }}
        >
          Pronto a superare il tuo esame?
        </h2>
        <p
          style={{
            fontFamily: bodyFont,
            fontSize: '17px',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: '36px',
          }}
        >
          Inizia adesso — il tuo piano di studio personalizzato ti aspetta.
        </p>
        <Link to="/dashboard">
          <button
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: C.dark,
              color: C.lime,
              fontFamily: displayFont,
              fontSize: '20px',
              padding: '16px 40px',
              borderRadius: '16px',
              border: `3px solid ${C.dark}`,
              cursor: 'pointer',
              boxShadow: `5px 5px 0px ${C.lime}`,
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-4px)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = `8px 8px 0px ${C.lime}`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = '';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = `5px 5px 0px ${C.lime}`;
            }}
          >
            Entra nella Dashboard <ArrowRight size={20} />
          </button>
        </Link>
      </section>

      {/* ─── FOOTER ─── */}
      <footer
        style={{
          borderTop: `3px solid ${C.dark}`,
          padding: '32px 80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          background: C.white,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color={C.pink} />
          <span style={{ fontFamily: displayFont, fontSize: '20px', color: C.dark }}>
            StudyAI
          </span>
          <span style={{ fontFamily: bodyFont, fontSize: '13px', color: '#888888', marginLeft: '8px' }}>
            Il tuo assistente di studio AI
          </span>
        </div>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link
            to="/dashboard"
            style={{
              fontFamily: bodyFont,
              fontSize: '14px',
              fontWeight: 600,
              color: C.dark,
              textDecoration: 'underline',
              textDecorationColor: C.teal,
              textUnderlineOffset: '3px',
            }}
          >
            Dashboard
          </Link>
          <Link
            to="/piano"
            style={{
              fontFamily: bodyFont,
              fontSize: '14px',
              fontWeight: 600,
              color: C.dark,
              textDecoration: 'underline',
              textDecorationColor: C.pink,
              textUnderlineOffset: '3px',
            }}
          >
            Piano di Studio
          </Link>
          <Link
            to="/progressi"
            style={{
              fontFamily: bodyFont,
              fontSize: '14px',
              fontWeight: 600,
              color: C.dark,
              textDecoration: 'underline',
              textDecorationColor: C.lilac,
              textUnderlineOffset: '3px',
            }}
          >
            Progressi
          </Link>
        </div>

        <p style={{ fontFamily: bodyFont, fontSize: '12px', color: '#AAAAAA' }}>
          © 2025 StudyAI · Made with ✦ and AI
        </p>
      </footer>
    </div>
  );
}
