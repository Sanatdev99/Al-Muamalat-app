import { ArrowRight } from "lucide-react";

const courseData = [
  
  {
    title: "Sharia Banking Basics",
    students: "60+",
    startDate: "12 Feb 2026",
    price: 150,
    oldPrice: 200,
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=2070",
    desc: "An introductory course on the operations and unique structures of Islamic banking institutions."
  },
  {
    title: "Risk & Takaful (Insurance)",
    students: "18+",
    startDate: "02 Apr 2026",
    price: 210,
    oldPrice: 250,
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070",
    desc: "Understanding the mutual risk-sharing model of Takaful vs traditional insurance structures."
  },
  {
    title: "Fintech in Islamic Finance",
    students: "50+",
    startDate: "20 May 2026",
    price: 280,
    oldPrice: 350,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070",
    desc: "Exploring how blockchain and AI are revolutionizing the modern halal financial ecosystem."
  }
];

const ProgramServices = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[130px]">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] font-black text-[#1C2532] mb-4 uppercase"> Our Services</h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed text-lg">
            Expert guidance for managing funds in alignment with Islamic principles, helping you make informed, halal investment decisions.
          </p>
        </div>

        {/* Grid with 6 Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courseData.map((course, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[32px] overflow-hidden shadow-lg shadow-gray-200/40 border border-gray-100 group transition-all duration-500 hover:-translate-y-3"
            >
              {/* Image Section */}
              <div className="relative h-[250px] overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                {/* Student Count Badge */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-3 shadow-md border border-gray-100">
                  <div className="flex -space-x-2">
                    <div className="w-7 h-7 rounded-full bg-teal-100 border-2 border-white flex items-center justify-center text-[10px] font-bold">AS</div>
                    <div className="w-7 h-7 rounded-full bg-orange-100 border-2 border-white flex items-center justify-center text-[10px] font-bold">JD</div>
                  </div>
                  <span className="text-xs font-black text-[#1C2532]">{course.students} students</span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                   <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
                    Starts: {course.startDate}
                  </p>
                  {index === 0 && (
                    <span className="bg-[#008F81]/10 text-[#008F81] text-[9px] font-bold px-2 py-0.5 rounded-md uppercase">Popular</span>
                  )}
                </div>
                
                <h3 className="text-2xl font-black text-[#008F81] mb-3 group-hover:text-[#1C2532] transition-colors leading-tight">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 h-[60px] line-clamp-3">
                  {course.desc}
                </p>

                {/* Price and Action */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Course Fee</span>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-[#F2994A]">${course.price}</span>
                      <span className="text-sm text-gray-300 line-through font-medium">${course.oldPrice}</span>
                    </div>
                  </div>
                  <button className="bg-[#008F81] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#1C2532] transition-all flex items-center gap-2 group/btn">
                    Enroll Now
                    <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramServices;