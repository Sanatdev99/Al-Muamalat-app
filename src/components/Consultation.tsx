const Consultation = () => {

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[130px]">
        <div className="flex flex-col lg:flex-row rounded-[40px] overflow-hidden shadow-sm border border-gray-100">
          
          {/* Left Side: Workshop Slider Info */}
          <div className="lg:w-7/12 bg-[#FDF0DE] p-12 md:p-20 flex flex-col justify-between min-h-[500px]">
            <div>
              <h2 className="text-[32px] md:text-[40px] font-black text-[#D48D3B] leading-tight mb-8">
                Workshops and Spiritual Development
              </h2>
              <p className="text-[#D48D3B] text-lg md:text-xl leading-relaxed opacity-90">
                Participate in our weekly workshops focused on Islamic studies and spiritual growth. 
                These sessions are designed to help you strengthen your connection with faith and 
                acquire essential skills for daily life.
              </p>
            </div>

            {/* Pagination Dots */}
            <div className="flex gap-2 mt-12">
              <div className="w-8 h-2 bg-[#008F81] rounded-full" />
              <div className="w-2 h-2 bg-white rounded-full" />
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
          </div>

          {/* Right Side: Consultation Form */}
          <div className="lg:w-5/12 bg-[#F9F8F6] p-12 md:p-16">
            <h3 className="text-3xl font-black text-[#1C2532] mb-4">Free consultation</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Leave your phone number, and we will reach out to provide you with complete 
              information about our courses.
            </p>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full p-4 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#008F81] transition-all"
              />
              
              <div className="flex items-center gap-2 w-full p-4 rounded-xl border border-gray-200 bg-white">
                <span className="flex items-center gap-1 text-gray-500 border-r pr-2">
                  🇬🇧 <span className="text-xs">▼</span>
                </span>
                <input 
                  type="tel" 
                  placeholder="+44" 
                  className="w-full focus:outline-none bg-transparent"
                />
              </div>

              <label className="flex items-start gap-3 pt-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="mt-1 w-4 h-4 accent-[#008F81] rounded"
                />
                <span className="text-sm text-gray-600 leading-snug">
                  I agree to the use of my personal information for consultation purposes.
                </span>
              </label>

              <button 
                type="submit" 
                className="w-full bg-[#008F81] text-white font-bold py-4 rounded-xl hover:bg-[#007a6e] transition-all mt-4 shadow-lg shadow-[#008f81]/20"
              >
                Submit
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Consultation;