import React from 'react';
import { useNavigate } from 'react-router-dom';

const SignUpForm = () => {
  const navigate = useNavigate();

  // Define the event type for TypeScript
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  return (
    <div className="w-full max-w-[420px] mx-auto">
      <h1 className="text-6xl font-[900] text-black mb-2 italic uppercase tracking-tighter">
        Get started
      </h1>
      
      <p className="text-gray-400 mb-8 font-medium">
        Already have an account? 
        <button 
          type="button"
          onClick={() => navigate('/login')} 
          className="text-[#008B74] ml-2 font-bold hover:underline cursor-pointer"
        >
          Sign in
        </button>
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name field */}
        <div className="relative">
          <input 
            type="text" 
            required
            placeholder="Enter your name" 
            className="w-full px-6 py-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#008B74] focus:ring-1 focus:ring-[#008B74] transition-all"
          />
        </div>

        {/* Email field */}
        <div className="relative">
          <input 
            type="email" 
            required
            placeholder="Enter your email" 
            className="w-full px-6 py-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#008B74] focus:ring-1 focus:ring-[#008B74] transition-all"
          />
        </div>

        {/* Country Selector */}
        <div className="relative">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
            <img src="https://flagcdn.com/w40/uz.png" className="w-5 h-auto rounded-[2px]" alt="UZ" />
          </div>
          <select className="w-full pl-14 pr-10 py-4 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#008B74] appearance-none text-gray-700 font-medium cursor-pointer">
            <option value="uz">Uzbekistan</option>
            <option value="kz">Kazakhstan</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-[#008B74] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#007a66] transition-all cursor-pointer">
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;