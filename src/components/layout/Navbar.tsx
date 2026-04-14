import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../../assests/logo.png'


const Navbar = () => {
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const programs = [
    { label: "International educational programs", path: "/programs" },
    { label: "Specialized courses", path: "/programs" },
    { label: "Islamic Finance Literacy Course", path: "/programs" },
    { label: "Certification program", path: "/programs" },
  ];

  const languages = [
    { code: 'ENG', name: 'English', flag: 'gb' },
    { code: 'RUS', name: 'Russian', flag: 'ru' },
    { code: 'UZB', name: 'Uzbek', flag: 'uz' },
  ];

  const [currentLang, setCurrentLang] = useState(languages[0]);

  return (
    <nav className="w-full bg-white border-b border-gray-100 relative z-[100]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-[130px] flex items-center justify-between h-[80px] lg:h-[100px]">

        {/* Logo Section */}
        <div className="flex items-center gap-2 lg:gap-3 flex-shrink-0 cursor-pointer" onClick={() => navigate('/')}>
          <img src={logo} alt="Logo" className="h-10 lg:h-12 w-auto" />
          <span className="text-[#008B74] font-bold text-lg lg:text-xl tracking-tight uppercase">AL MUAMALAT</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 font-medium text-gray-600 h-full">
          <Link to="/" className="text-[#008B74] hover:opacity-80 transition-opacity text-sm lg:text-base">Home</Link>

          {/* Programs Dropdown */}
          <div
            className="relative h-full flex items-center cursor-pointer"
            onMouseEnter={() => setIsProgramsOpen(true)}
            onMouseLeave={() => setIsProgramsOpen(false)}
          >
            <div className={`flex items-center gap-1 text-sm lg:text-base transition-colors ${isProgramsOpen ? 'text-[#008B74]' : 'hover:text-[#008B74]'}`}>
              <span>Programs</span>
              <svg className={`w-4 h-4 transition-transform duration-200 ${isProgramsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {isProgramsOpen && (
              <div className="absolute top-[70%] left-0 w-[280px] pt-6 z-50">
                <div className="bg-white border border-gray-100 rounded-xl shadow-2xl py-2 animate-in fade-in slide-in-from-top-2">
                  {programs.map((item, index) => (
                    <Link key={index} to={item.path} className="block px-6 py-3 text-sm text-gray-700 hover:bg-[#F0F9F7] hover:text-[#008B74] border-b last:border-0 border-gray-50 transition-colors">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="#" className="hover:text-[#008B74] transition-colors text-sm lg:text-base">Finance tools</Link>
          <Link to="#" className="hover:text-[#008B74] transition-colors text-sm lg:text-base">Contact</Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 lg:gap-6 flex-shrink-0">
          
          {/* Language Picker */}
          <div 
            className="relative py-2 hidden sm:block" 
            onMouseEnter={() => setIsLangOpen(true)}
            onMouseLeave={() => setIsLangOpen(false)}
          >
            <div className="flex items-center gap-2 cursor-pointer group">
              <img src={`https://flagcdn.com/w40/${currentLang.flag}.png`} alt={currentLang.code} className="w-6 h-auto rounded-[2px] shadow-sm object-cover" />
              <span className="font-medium text-gray-700 uppercase group-hover:text-[#008B74] text-sm transition-colors">{currentLang.code}</span>
              <svg className={`w-3 h-3 text-gray-400 group-hover:text-[#008B74] transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {isLangOpen && (
              <div className="absolute top-[70%] right-0 w-36 pt-6 z-50">
                <div className="bg-white border border-gray-100 rounded-xl shadow-2xl py-2 animate-in fade-in slide-in-from-top-2">
                  {languages.map((lang) => (
                    <button 
                      key={lang.code} 
                      onClick={() => { setCurrentLang(lang); setIsLangOpen(false); }} 
                      className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-[#F0F9F7] hover:text-[#008B74] cursor-pointer transition-colors"
                    >
                      <img src={`https://flagcdn.com/w40/${lang.flag}.png`} className="w-5 h-auto rounded-[2px] object-cover" alt={lang.name} />
                      <span className="font-medium">{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-[1px] bg-gray-200 hidden sm:block"></div>

          {/* Desktop Sign In - Nav ichiga ko'chirildi */}
          <button 
            onClick={() => navigate('/login')}
            className="hidden sm:block bg-[#008B74] text-white px-4 lg:px-8 py-2 lg:py-3 rounded-lg font-semibold hover:bg-[#007a66] transition-all cursor-pointer whitespace-nowrap text-sm lg:text-base shadow-sm active:scale-95"
          >
            Sign in
          </button>

          {/* Mobile Hamburger */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:text-[#008B74] focus:outline-none transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-[80px] left-0 w-full bg-white border-b border-gray-100 shadow-xl z-40 p-5 space-y-4 animate-in slide-in-from-top-5">
          <Link to="/" className="block font-medium text-[#008B74]">Home</Link>
          
          <div className="space-y-2">
             <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Programs</p>
             {programs.map((item, idx) => (
               <Link key={idx} to={item.path} className="block pl-4 text-gray-700 text-sm py-2 border-l-2 border-gray-100 hover:border-[#008B74] hover:text-[#008B74] transition-all">{item.label}</Link>
             ))}
          </div>

          <Link to="#" className="block font-medium text-gray-700">Finance tools</Link>
          <Link to="#" className="block font-medium text-gray-700">Contact</Link>
          
          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Language</p>
            <div className="flex gap-3">
              {languages.map((lang) => (
                <button 
                  key={lang.code}
                  onClick={() => { setCurrentLang(lang); setIsMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${currentLang.code === lang.code ? 'border-[#008B74] bg-[#F0F9F7] text-[#008B74]' : 'border-gray-200 text-gray-500'}`}
                >
                  <img src={`https://flagcdn.com/w40/${lang.flag}.png`} className="w-4 h-auto rounded-[2px] object-cover" alt={lang.code} />
                  {lang.code}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={() => { navigate('/login'); setIsMobileMenuOpen(false); }}
              className="bg-[#008B74] text-white w-full py-3 rounded-lg font-bold shadow-md active:scale-95 transition-all"
            >
              Sign in
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;