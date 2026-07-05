import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Features from './pages/Features';
import Download from './pages/Download';
import Pricing from './pages/Pricing';
import About from './pages/About';

const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path={`${BASE}/`} element={<Home />} />
          <Route path={`${BASE}/features`} element={<Features />} />
          <Route path={`${BASE}/download`} element={<Download />} />
          <Route path={`${BASE}/pricing`} element={<Pricing />} />
          <Route path={`${BASE}/about`} element={<About />} />
          <Route path={`${BASE}/*`} element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
