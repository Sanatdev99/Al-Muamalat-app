import SignUpForm from './SignUpPage';

const SignUpPage = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFB] flex items-center justify-center p-4 lg:p-10">
      {/* Outer Container */}
      <div className="bg-white w-full max-w-[1200px] min-h-[750px] rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        
        {/* Left Side: Sign Up Form */}
        <div className="w-full md:w-1/2 p-8 lg:p-16 flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#008B74] rounded-lg flex items-center justify-center text-white text-xs">📖</div>
              <span className="text-[#008B74] font-bold text-xl uppercase">AL MUAMALAT</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] text-gray-400 uppercase font-black">Questions?</p>
                <p className="text-[#008B74] font-bold text-sm">Ask Diyor</p>
              </div>
              <img src="/diyor-avatar.png" className="w-10 h-10 rounded-full border-2 border-[#008B74] object-cover" alt="Support" />
            </div>
          </div>

          <div className="flex-grow flex flex-col justify-center">
            <SignUpForm />
          </div>
        </div>

        {/* Right Side: Branding Block */}
        <div className="w-full md:w-1/2 p-6 hidden md:block">
          <div className="w-full h-full bg-[#008B74] rounded-[24px] relative flex flex-col items-center justify-end p-12 overflow-hidden text-center">
            <div className="relative z-10 mb-10 w-full flex justify-center">
               <img src="/auth-illustration.png" alt="Illustration" className="max-w-[90%] h-auto drop-shadow-2xl" />
            </div>
            <h2 className="text-white text-3xl font-bold leading-tight relative z-10">
              Welcome to Al Muamalat – Empowering Your Journey in Islamic Finance
            </h2>
            <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SignUpPage;