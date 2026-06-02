import { useState, useRef, type ReactElement } from 'react';
import Layout from '../components/Layout';
import { mockDocuments } from '../data/mockData';
import { Upload, Link, Trash2, Eye, FileText, FileImage, File, CheckCircle } from 'lucide-react';

const C = {
  pink: '#FF2D78', teal: '#00D9D9', lime: '#AAFF00',
  yellow: '#FFD700', lilac: '#C084FC', dark: '#1A1A1A',
  white: '#FFFFFF', bg: '#FAFAF8',
};
const df = "'Fredoka One', 'Inter', sans-serif";
const bf = "'Inter', sans-serif";

type DocStatus = 'analyzed' | 'analyzing' | 'pending';

interface Document {
  id: string;
  name: string;
  type: string;
  pages: number;
  size: string;
  addedDate: string;
  status: DocStatus;
  progress: number;
}

const fileIcons: Record<string, ReactElement> = {
  pdf: <FileText size={26} color={C.pink} />,
  docx: <FileText size={26} color={C.teal} />,
  ppt: <FileImage size={26} color={C.yellow} />,
  txt: <File size={26} color="#AAAAAA" />,
};

const fileCardColors: Record<string, string> = {
  pdf: C.pink,
  docx: C.teal,
  ppt: C.yellow,
  txt: '#CCCCCC',
};

const statusMessages = [
  'Leggendo il documento...',
  'Estraendo argomenti chiave...',
  'Stimando tempo di studio...',
  'Documento pronto! ✅',
];

export default function Repository() {
  const [docs, setDocs] = useState<Document[]>(mockDocuments);
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [analysisMessage, setAnalysisMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateAnalysis = (docId: string) => {
    let step = 0;
    const interval = setInterval(() => {
      setAnalysisMessage(statusMessages[step]);
      step++;
      if (step < statusMessages.length) {
        setDocs(prev => prev.map(d => d.id === docId ? { ...d, progress: Math.min((step / 3) * 100, 100) } : d));
      } else {
        clearInterval(interval);
        setDocs(prev => prev.map(d => d.id === docId ? { ...d, status: 'analyzed', progress: 100 } : d));
        setAnalysisMessage('');
      }
    }, 900);
  };

  const addDocument = (name: string, type: string) => {
    const newDoc: Document = {
      id: Date.now().toString(), name, type,
      pages: Math.floor(Math.random() * 200) + 20,
      size: `${(Math.random() * 5 + 0.5).toFixed(1)}MB`,
      addedDate: new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }),
      status: 'analyzing', progress: 0,
    };
    setDocs(prev => [...prev, newDoc]);
    simulateAnalysis(newDoc.id);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false);
    Array.from(e.dataTransfer.files).forEach(f => addDocument(f.name, f.name.split('.').pop() || 'txt'));
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files || []).forEach(f => addDocument(f.name, f.name.split('.').pop() || 'txt'));
  };

  return (
    <Layout title="Repository Documenti" subtitle="I tuoi materiali di studio">
      {/* Upload area */}
      <div
        onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: `3px dashed ${isDragging ? C.teal : C.dark}`,
          borderRadius: '20px',
          padding: '52px',
          textAlign: 'center',
          background: isDragging ? `${C.teal}15` : C.white,
          cursor: 'pointer',
          marginBottom: '20px',
          transition: 'all 0.2s ease',
          boxShadow: isDragging ? `5px 5px 0px ${C.teal}` : `5px 5px 0px ${C.dark}`,
        }}
      >
        <div
          style={{
            width: '64px', height: '64px',
            background: isDragging ? C.teal : C.dark,
            border: `3px solid ${C.dark}`,
            borderRadius: '16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px',
            boxShadow: `3px 3px 0px ${isDragging ? C.dark : C.teal}`,
            animation: isDragging ? 'floatSlow 1s ease-in-out infinite' : 'none',
          }}
        >
          <Upload size={28} color={isDragging ? C.dark : C.lime} />
        </div>
        <p style={{ fontFamily: df, fontSize: '20px', color: C.dark, marginBottom: '6px' }}>
          {isDragging ? 'Rilascia i tuoi file qui ✦' : 'Trascina qui i tuoi file'}
        </p>
        <p style={{ fontFamily: bf, color: '#888', fontSize: '13px', marginBottom: '18px' }}>
          PDF, Word, PowerPoint, TXT
        </p>
        <button
          onClick={e => { e.stopPropagation(); fileInputRef.current?.click(); }}
          style={{
            background: C.dark, border: `2.5px solid ${C.dark}`,
            borderRadius: '100px', padding: '10px 24px',
            fontFamily: df, color: C.lime, fontSize: '15px',
            cursor: 'pointer', boxShadow: `3px 3px 0px ${C.lime}`,
          }}
        >
          Sfoglia file
        </button>
        <input ref={fileInputRef} type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" style={{ display: 'none' }} onChange={handleFileInput} />
      </div>

      {/* URL input */}
      <div
        style={{
          background: C.white, border: `3px solid ${C.dark}`, borderRadius: '14px',
          padding: '16px 20px', marginBottom: '24px', display: 'flex',
          gap: '12px', alignItems: 'center', boxShadow: `4px 4px 0px ${C.yellow}`,
        }}
      >
        <div style={{ width: '36px', height: '36px', background: C.yellow, border: `2px solid ${C.dark}`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Link size={16} color={C.dark} />
        </div>
        <input
          value={urlInput}
          onChange={e => setUrlInput(e.target.value)}
          placeholder="Oppure incolla un link (YouTube, articolo web...)"
          style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: bf, color: C.dark, fontSize: '14px' }}
        />
        <button
          onClick={() => { if (urlInput.trim()) { addDocument(urlInput, 'url'); setUrlInput(''); } }}
          style={{
            background: C.dark, border: `2.5px solid ${C.dark}`, borderRadius: '10px',
            padding: '9px 18px', fontFamily: df, color: C.yellow, fontSize: '14px',
            cursor: 'pointer', boxShadow: `3px 3px 0px ${C.yellow}`,
          }}
        >
          Aggiungi
        </button>
      </div>

      {/* Analysis message */}
      {analysisMessage && (
        <div style={{ background: C.teal, border: `2.5px solid ${C.dark}`, borderRadius: '12px', padding: '12px 16px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: `3px 3px 0px ${C.dark}` }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: C.dark, animation: 'pulse 1s infinite', flexShrink: 0 }} />
          <span style={{ fontFamily: df, fontSize: '15px', color: C.dark }}>{analysisMessage}</span>
        </div>
      )}

      {/* Documents grid */}
      <div>
        <p style={{ fontFamily: bf, color: '#888', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '16px' }}>
          ✦ {docs.length} DOCUMENTI
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {docs.map((doc, i) => (
            <DocumentCard key={doc.id} doc={doc} onDelete={id => setDocs(prev => prev.filter(d => d.id !== id))} accentColor={fileCardColors[doc.type] || C.lilac} rotate={i % 2 === 0 ? 'rotate(-0.8deg)' : 'rotate(0.8deg)'} />
          ))}
        </div>
      </div>
    </Layout>
  );
}

function DocumentCard({ doc, onDelete, accentColor, rotate }: { doc: Document; onDelete: (id: string) => void; accentColor: string; rotate: string }) {
  const icon = fileIcons[doc.type] || <File size={26} color="#AAAAAA" />;

  return (
    <div
      style={{
        background: C.white, border: `3px solid ${C.dark}`, borderRadius: '16px',
        padding: '18px', transform: rotate, boxShadow: `5px 5px 0px ${accentColor}`,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) translateY(-4px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = `7px 7px 0px ${accentColor}`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.transform = rotate;
        (e.currentTarget as HTMLDivElement).style.boxShadow = `5px 5px 0px ${accentColor}`;
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
        <div style={{ padding: '8px', background: `${accentColor}33`, border: `2px solid ${C.dark}`, borderRadius: '10px', flexShrink: 0 }}>{icon}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontFamily: bf, fontSize: '14px', fontWeight: 600, color: C.dark, marginBottom: '3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {doc.name}
          </p>
          <p style={{ fontFamily: bf, color: '#888', fontSize: '12px' }}>{doc.pages} pag. · {doc.size}</p>
          <p style={{ fontFamily: bf, color: '#BBBBBB', fontSize: '11px', marginTop: '2px' }}>Aggiunto: {doc.addedDate}</p>
        </div>
      </div>

      {/* Progress */}
      <div style={{ marginBottom: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
          <span style={{ fontFamily: df, fontSize: '12px', color: doc.status === 'analyzed' ? C.dark : '#888' }}>
            {doc.status === 'analyzed' ? '✅ Analizzato' : doc.status === 'analyzing' ? '⏳ In analisi...' : '⏸ In attesa'}
          </span>
          <span style={{ fontFamily: bf, fontSize: '11px', color: '#888' }}>{doc.progress}%</span>
        </div>
        <div style={{ background: '#E8E8E8', borderRadius: '4px', height: '6px', border: `1.5px solid ${C.dark}` }}>
          <div
            style={{
              background: doc.status === 'analyzed' ? C.lime : accentColor,
              width: `${doc.progress}%`, height: '100%', borderRadius: '3px',
              transition: 'width 0.4s ease',
            }}
          />
        </div>
      </div>

      {doc.status === 'analyzed' && (
        <p style={{ fontFamily: df, fontSize: '12px', color: C.dark, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <CheckCircle size={12} color={C.lime} /> Pronto per il piano
        </p>
      )}

      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          style={{
            flex: 1, background: C.bg, border: `2px solid ${C.dark}`, borderRadius: '8px',
            padding: '7px', fontFamily: bf, color: C.dark, fontSize: '12px', fontWeight: 500,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', cursor: 'pointer',
          }}
        >
          <Eye size={13} /> Anteprima
        </button>
        <button
          onClick={() => onDelete(doc.id)}
          style={{
            background: `${C.pink}22`, border: `2px solid ${C.pink}`, borderRadius: '8px',
            padding: '7px 11px', color: C.pink, cursor: 'pointer',
            display: 'flex', alignItems: 'center',
          }}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
