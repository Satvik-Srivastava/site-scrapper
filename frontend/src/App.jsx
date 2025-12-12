import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import ScrapeForm from './components/ScrapeForm'
import Navbar from './components/Navbar';
import ScrapeResult from './components/ScrapeResult';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ScrapeForm />} />
        <Route path="/result" element={<ScrapeResult />} />
      </Routes>
    </Router>
  );
}

export default App;

