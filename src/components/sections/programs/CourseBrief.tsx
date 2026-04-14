import { ChevronDown } from "lucide-react";

const CourseBrief = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[130px]">
        <h2 className="text-[40px] font-black text-[#1C2532] text-center mb-16">
          Brief information about the course
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Video Lessons Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#008F81]">
              <h3 className="text-3xl font-black">Videodarslar</h3>
              <ChevronDown className="w-8 h-8" />
            </div>
            <p className="text-xl text-gray-600 leading-relaxed">
              Lessons are posted on the platform in the form of videos, 
              which can be viewed anytime and anywhere. Video lessons are updated.
            </p>
          </div>

          {/* Tasks Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#008F81]">
              <h3 className="text-3xl font-black">Tasks</h3>
              <ChevronDown className="w-8 h-8" />
            </div>
            <p className="text-xl text-gray-600 leading-relaxed">
              Test tasks are given at the end of the module. Only students 
              who successfully pass the test will be able to access the lessons 
              in the next module.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseBrief;