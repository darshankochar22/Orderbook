import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { TradePage } from './pages/TradePage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { SpotPage } from './pages/SpotPage';
import { LendPage } from './pages/LendPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/trade/:marketId" element={<TradePage />} />
          <Route path="/trade" element={<Navigate to="/trade/SOL-PERP" replace />} />
          <Route path="/spot" element={<SpotPage />} />
          <Route path="/lend" element={<LendPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
