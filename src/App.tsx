import { HashRouter, Routes, Route } from 'react-router-dom';
import { QuizProvider } from './context/QuizContext';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
import AboutPage from './pages/AboutPage';
import FAQPage from './pages/FAQPage';
import GalleryPage from './pages/GalleryPage';

export default function App() {
  return (
    <ErrorBoundary>
      <QuizProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/test" element={<QuizPage />} />
              <Route path="/result/:typeCode" element={<ResultPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
            </Routes>
          </Layout>
        </HashRouter>
      </QuizProvider>
    </ErrorBoundary>
  );
}
