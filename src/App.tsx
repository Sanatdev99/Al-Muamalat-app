import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './components/SignForm'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Auth Sahifalari: Bu yerda Navbar ko'rinmaydi */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        {/* 2. Asosiy Sahifalar: Hammasi Layout ichida (Navbar bilan) */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          
          {/* Kelajakda qo'shiladigan sahifalar shu yerga tushadi: */}
          {/* <Route path="/programs" element={<ProgramsPage />} /> */}
          {/* <Route path="/contact" element={<ContactPage />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;