import { Routes, Route } from 'react-router-dom';
import UploadPage from './pages/UploadPage';
import PuzzlePage from './pages/PuzzlePage';
import ResultPage from './pages/ResultPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<UploadPage />} />
      <Route path="/puzzle" element={<PuzzlePage />} />
      <Route path="/result" element={<ResultPage />} />
    </Routes>
  );
}

export default App;
