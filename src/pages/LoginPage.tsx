// src/components/LoginForm.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login:', { email, password });
    // TODO: API call here
    // For now, just navigate to home
    navigate('/home');
  };

  return (
    <div className="w-full">
      <h1 className="text-6xl font-[900] text-black mb-4 italic uppercase tracking-tighter">
        Get started
      </h1>
      
      <p className="text-gray-400 mb-8 font-medium">
        Don't have an account? 
        <button 
          onClick={() => navigate('/signup')} 
          className="text-[#008B74] ml-2 font-bold hover:underline cursor-pointer"
        >
          Sign up
        </button>
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <input 
            type="email" 
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-6 py-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#008B74] focus:ring-1 focus:ring-[#008B74] transition-all"
          />
          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </span>
        </div>

        <div className="relative">
          <input 
            type="password" 
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-6 py-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#008B74] focus:ring-1 focus:ring-[#008B74] transition-all"
          />
        </div>

        <button type="submit" className="w-full bg-[#008B74] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#007a66] transition-all shadow-lg shadow-[#008b74]/20 active:scale-[0.98] cursor-pointer">
          Log in
        </button>
      </form>

      <p className="text-center mt-8 text-gray-400 font-medium">
        <button 
          onClick={() => navigate('/signup')} 
          className="hover:text-[#008B74] transition-colors cursor-pointer"
        >
          Create a new account !
        </button>
      </p>
    </div>
  );
};

export default LoginForm;