import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ArrowLeft, ArrowRight, Play } from "lucide-react";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const mediaItems = [
  { title: "Why Islamic finance?", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071", buttonColor: "bg-[#007AFF]" },
  { title: "What makes Islamic finance unique?", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070", buttonColor: "bg-white" },
  { title: "How is risk managed in Islamic finance?", image: "https://images.unsplash.com/photo-1454165833767-027ffea9e78a?q=80&w=2070", buttonColor: "bg-white" },
  { title: "Understanding Shariah Compliance", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070", buttonColor: "bg-white" },
  { title: "Future of Digital Halal Economy", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070", buttonColor: "bg-[#007AFF]" },
  { title: "Islamic Banking vs Traditional Banking", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070", buttonColor: "bg-white" },
];

const MediaShowcase = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[130px]">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] font-black text-[#1C2532] mb-4 uppercase tracking-tight">Our Media</h2>
          <p className="text-gray-700 max-w-2xl mx-auto leading-relaxed font-extrabold text-xl">
            Our team consists of seasoned professionals with extensive experience in Islamic finance and management.Each member brings a unique set of skills and expertise
          </p>
        </div>

        {/* Sub-header with Custom Navigation Buttons */}
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-2xl md:text-3xl font-black text-[#1C2532]">Our media showcase</h3>
          <div className="flex gap-4">
            <button id="media-prev" className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-all cursor-pointer z-10">
              <ArrowLeft className="w-6 h-6 text-[#1C2532]" />
            </button>
            <button id="media-next" className="w-12 h-12 rounded-full bg-[#008F81] flex items-center justify-center hover:bg-[#007a6e] transition-all shadow-lg cursor-pointer z-10">
              <ArrowRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={{
            prevEl: '#media-prev',
            nextEl: '#media-next',
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="rounded-[40px]"
        >
          {mediaItems.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-[480px] rounded-[40px] overflow-hidden group cursor-pointer shadow-md">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-10 left-8 right-8 flex justify-between items-end">
                  <h4 className="text-white text-xl font-bold max-w-[200px] leading-tight drop-shadow-md">
                    {item.title}
                  </h4>
                  <div className={`${item.buttonColor} w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110`}>
                    <Play className={`w-6 h-6 ${item.buttonColor === 'bg-white' ? 'text-[#1C2532]' : 'text-white'} fill-current`} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default MediaShowcase;