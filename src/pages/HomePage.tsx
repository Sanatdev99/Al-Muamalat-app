import student from '../assests/hero-student.png'


const HeroSection = () => {
  const sharedPadding = "px-6 md:px-10 lg:px-[130px]";
  const sharedMaxWidth = "max-w-[1440px] mx-auto";

  return (
    <section className="relative w-full bg-[#008F81] min-h-[700px] lg:h-[800px] flex items-center overflow-hidden">
<div className={`${sharedPadding} ${sharedMaxWidth} relative w-full h-full flex flex-col lg:flex-row items-center`}>
        
        {/* LEFT SIDE: Typography & Content */}
        <div className="w-full lg:w-[65%] z-20 text-white text-center lg:text-left mt-24 lg:mt-0 flex flex-col items-center lg:items-start">
          
          {/* THE FIX: Tag is now inside this container for perfect alignment */}
          <div className="mb-8 lg:mb-12">
            <div className="bg-white text-[#008F81] px-6 py-3 rounded-2xl font-bold text-xs md:text-[15px] shadow-xl inline-block">
              Seeking Knowledge is an Obligation in Islam
            </div>
          </div>

          <h1 className="text-[40px] md:text-7xl lg:text-[88px] font-[900] leading-[1.0] tracking-[-0.03em] mb-12 drop-shadow-md">
            Enhance Your <br className="hidden md:block" />
            Understanding of <br className="hidden md:block" />
            Islamic Ethics with <br className="hidden md:block" />
            Al-Muamalat
          </h1>

          {/* Glassmorphic Review Badge */}
          <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-xl p-2 pr-8 rounded-[24px] border border-white/20 mx-auto lg:mx-0 shadow-2xl">
            <div className="bg-[#FF6A13] text-white px-6 py-4 rounded-[18px] font-black text-[11px] md:text-xs uppercase tracking-widest shadow-lg">
              STUDENTS' OPINION
            </div>

            <div className="flex -space-x-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="w-12 h-12 rounded-full border-[3px] border-[#008F81] bg-gray-400 shadow-xl overflow-hidden" />
              ))}
            </div>

            <div className="flex flex-col items-start ml-2">
              <div className="flex text-[#FBBF24] gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .587l3.668 7.425 8.332 1.151-6.063 5.852 1.48 8.254-7.417-3.922-7.417 3.922 1.48-8.254-6.063-5.852 8.332-1.151z" /></svg>
                ))}
              </div>
              <p className="text-[11px] font-extrabold text-white/90 uppercase tracking-tighter">
                (10k+ Reviews)
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Image Composition */}
        <div className="w-full lg:w-[40%] h-full relative flex justify-center lg:justify-end items-end self-end mt-12 lg:mt-0">

          {/* FLOATING 250k CARD */}
          <div className="absolute top-[15%] left-0 lg:-left-32 z-30 bg-white/20 backdrop-blur-2xl px-6 py-4 lg:px-8 lg:py-6 rounded-[30px] lg:rounded-[40px] flex items-center gap-5 border border-white/30 shadow-[0_25px_50px_rgba(0,0,0,0.2)]">
            <div className="w-12 h-12 lg:w-16 lg:h-16 bg-[#3ABEF9] rounded-2xl flex items-center justify-center text-white shadow-inner">
              <svg className="w-7 h-7 lg:w-9 lg:h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2zM15 13l-3 3-1.5-1.5" />
              </svg>
            </div>
            <div className="text-white">
              <p className="text-2xl lg:text-4xl font-[1000] leading-none">250k</p>
              <p className="text-[9px] lg:text-[12px] font-bold opacity-80 uppercase tracking-widest mt-2">Assisted Student</p>
            </div>
          </div>

          {/* THE STUDENT - Large scale and translate-y for 3D overlap */}
          <img
            src={student}
            alt="Student"
            className="relative z-10 w-auto h-[550px] md:h-[700px] lg:h-[850px] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.4)] translate-y-8 lg:translate-y-20"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;