import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import StudyPlan from './pages/StudyPlan';
import Repository from './pages/Repository';
import StudySession from './pages/StudySession';
import Flashcards from './pages/Flashcards';
import Quiz from './pages/Quiz';
import Progress from './pages/Progress';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/piano" element={<StudyPlan />} />
        <Route path="/repository" element={<Repository />} />
        <Route path="/sessione" element={<StudySession />} />
        <Route path="/flashcard" element={<Flashcards />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/progressi" element={<Progress />} />
        <Route path="/impostazioni" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}
