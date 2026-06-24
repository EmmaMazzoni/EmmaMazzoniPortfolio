import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Home from './pages/Home';
import DesignWork from './pages/DesignWork';
import './styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/design-work" element={<DesignWork />} />
      </Routes>
    </BrowserRouter>
  );
}
