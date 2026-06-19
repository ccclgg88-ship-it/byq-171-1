import { Routes, Route } from 'react-router-dom';
import UploadPage from './pages/UploadPage';
import PuzzlePage from './pages/PuzzlePage';
import LoadingPage from './pages/LoadingPage';
import ResultPage from './pages/ResultPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<UploadPage />} />
      <Route path="/puzzle" element={<PuzzlePage />} />
      <Route path="/loading" element={<LoadingPage />} />
      <Route path="/result" element={<ResultPage />} />
    </Routes>
  );
}

export default App;
