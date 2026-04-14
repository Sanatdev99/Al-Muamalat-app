import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ProgramsPage from './pages/ProgramsPage';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Pages: No Navbar/Layout wrapper */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        {/* Main Pages: Wrapped in Layout (includes Navbar) */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/programs" element={<ProgramsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
