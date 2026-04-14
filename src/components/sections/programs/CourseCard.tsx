import { Star, ArrowUpRight } from "lucide-react";

interface CourseProps {
  category: string;
  title: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
}

const CourseCard = ({ category, title, rating, reviews, price, image }: CourseProps) => {
  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300">
      {/* Category Tag & Image */}
      <div className="relative bg-[#FDF0DE] rounded-2xl h-[200px] mb-6 flex items-center justify-center overflow-hidden">
        <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-lg text-sm font-bold text-[#1C2532]">
          {category}
        </span>
        <img src={image} alt={title} className="w-40 h-40 object-contain group-hover:scale-110 transition-transform duration-500" />
      </div>

      {/* Content */}
      <h4 className="text-xl font-bold text-[#1C2532] mb-3 line-clamp-1">{title}</h4>
      
      <div className="flex items-center gap-2 mb-6">
        <div className="flex text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill={i < Math.floor(rating) ? "currentColor" : "none"} />
          ))}
        </div>
        <span className="text-gray-400 text-sm">({reviews})</span>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-50">
        <span className="text-2xl font-black text-[#1C2532]">${price}</span>
        <button className="w-12 h-12 rounded-full bg-[#E0F2F1] text-[#008F81] flex items-center justify-center group-hover:bg-[#008F81] group-hover:text-white transition-all">
          <ArrowUpRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default CourseCard;