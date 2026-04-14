import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaTelegramPlane, FaInstagram, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

// Import your images - ensure paths match your folder
import member1 from "../../../assests/diyor.png";
import member2 from "../../../assests/hero-student.png";
import member3 from "../../../assests/auth-illustration.png";

const teamMembers = [
  {
    name: "Dr. Mezbah Uddin Ahmed",
    image: member1,
    role: "Islamic Finance Expert",
    bio: "Seasoned professional with extensive experience in Shariah-compliant fund management and ethical investment strategies.",
  },
  {
    name: "Sarah Al-Farsi",
    image: member2,
    role: "Senior Consultant",
    bio: "Specializes in international relations and establishing connections between global Islamic financial organizations.",
  },
  {
    name: "Omar Kabbani",
    image: member3,
    role: "Shariah Auditor",
    bio: "Dedicated to examining business models to ensure they strictly adhere to the core principles of Islamic ethics.",
  },
];

const ExpertTeam = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[130px]">
        
        <div className="text-center mb-16">
          <h2 className="text-[40px] font-black text-[#1C2532] mb-4">Our Expert Team</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Our team consists of seasoned professionals with extensive experience in Islamic finance and management.
          </p>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          className="pb-16"
        >
          {teamMembers.map((member, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#D1E7E5] rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 shadow-sm mx-auto max-w-[1000px]">
                {/* Image Container */}
                <div className="w-full md:w-1/3 flex justify-center">
                  <div className="relative w-64 h-64 md:w-80 md:h-80">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-contain rounded-2xl drop-shadow-xl" 
                    />
                  </div>
                </div>
                
                {/* Content Container */}
                <div className="w-full md:w-2/3 text-center md:text-left">
                  <span className="text-[#008F81] font-bold uppercase tracking-widest text-sm">
                    {member.role}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-black text-[#1C2532] mt-2 mb-6">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    {member.bio}
                  </p>
                  
                  {/* Social Icons */}
                  <div className="flex justify-center md:justify-start gap-6 text-[#1C2532]">
                    <FaTelegramPlane size={20} className="cursor-pointer hover:text-[#008F81] transition-colors" />
                    <FaInstagram size={20} className="cursor-pointer hover:text-[#008F81] transition-colors" />
                    <FaFacebook size={20} className="cursor-pointer hover:text-[#008F81] transition-colors" />
                    <FaXTwitter size={20} className="cursor-pointer hover:text-[#008F81] transition-colors" />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom Styles for Swiper Pagination */}
      <style>{`
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #cbd5e1;
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          width: 30px;
          border-radius: 5px;
          background: #008F81 !important;
        }
      `}</style>
    </section>
  );
};

export default ExpertTeam;