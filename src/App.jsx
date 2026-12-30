import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import HomePage from './pages/HomePage';
import GuideOverviewPage from './pages/GuideOverviewPage';
import TopicPage from './pages/TopicPage';
import PracticePage from './pages/PracticePage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <LearningProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-[#111827] dark:text-slate-100">
          <Navbar />
          <SearchModal />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/guide" element={<GuideOverviewPage />} />
              <Route path="/topic/:slug" element={<TopicPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </LearningProvider>
  );
}
