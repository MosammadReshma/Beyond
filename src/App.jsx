
import { Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Join from './pages/Join';
import Community from './pages/Community';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/join" element={<Join />} />
      <Route path="/community" element={<Community />} />
    </Routes>
  );
}

export default App;
