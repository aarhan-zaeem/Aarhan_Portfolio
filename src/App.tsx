import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Academic from './pages/Academic';
import Golf from './pages/Golf';
import TableTennis from './pages/TableTennis';
import Basketball from './pages/Basketball';
import Football from './pages/Football';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/academic" element={<Academic />} />
        <Route path="/golf" element={<Golf />} />
        <Route path="/table-tennis" element={<TableTennis />} />
        <Route path="/basketball" element={<Basketball />} />
        <Route path="/football" element={<Football />} />
      </Routes>
    </Router>
  );
}

export default App;
