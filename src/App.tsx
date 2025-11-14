import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Page1 } from './pages/Page1';
import { Page2 } from './pages/Page2';
import { Page3 } from './pages/Page3';
import { Layout } from './components/Layout';
import './styles/App.css';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/page-1" element={<Page1 />} />
          <Route path="/page-2" element={<Page2 />} />
          <Route path="/page-3" element={<Page3 />} />
          <Route path="/" element={<Navigate to="/page-1" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

