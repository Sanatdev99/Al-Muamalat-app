import { Wallet, Globe, GraduationCap, Building2, BarChart3, ClipboardCheck } from "lucide-react";

const services = [
  { 
    title: "Islamic Fund Management", 
    color: "bg-[#EEF2FF]", // Light Blue
    icon: <Wallet className="w-6 h-6 text-blue-600" />,
    description: "We assist retail and institutional clients in managing their funds in accordance with Islamic principles, providing practical advice for making halal investments."
  },
  { 
    title: "International Relations", 
    color: "bg-[#ECFDF5]", // Light Green
    icon: <Globe className="w-6 h-6 text-emerald-600" />,
    description: "We establish connections with local and international organizations to promote Islamic financial systems and create partnerships that support financial inclusion."
  },
  { 
    title: "Education and Training", 
    color: "bg-[#FDF2F8]", // Light Pink
    icon: <GraduationCap className="w-6 h-6 text-pink-600" />,
    description: "We offer short-term training courses, seminars, and conferences conducted by experts, along with study tours to leading Islamic financial institutions."
  },
  { 
    title: "For Islamic Banks", 
    color: "bg-[#F5F3FF]", // Light Purple
    icon: <Building2 className="w-6 h-6 text-purple-600" />,
    description: "We provide experienced consulting on the establishment and management of Islamic banks and branches. We support the development of competitive products."
  },
  { 
    title: "Islamic Capital Market", 
    color: "bg-[#F8FAFC]", // Light Gray
    icon: <BarChart3 className="w-6 h-6 text-slate-600" />,
    description: "We provide expert advice on the Islamic capital market, including Shariah-compliant investment products, sukuk issuance, and ethical portfolio management."
  },
  { 
    title: "Shariah Compliance Audit", 
    color: "bg-[#FFFBEB]", // Light Yellow
    icon: <ClipboardCheck className="w-6 h-6 text-amber-600" />,
    description: "We provide Shariah supervision and audit services, examining the compliance of business models with Shariah principles."
  },
];

const Services = () => {
  return (
    <section className="py-24 px-6 md:px-10 lg:px-[130px] max-w-[1440px] mx-auto bg-white">
      <div className="text-center mb-16">
        <h2 className="text-[40px] font-black mb-4 text-[#1C2532]">Our services</h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Expert guidance for managing funds in alignment with Islamic principles, 
          helping you make informed, halal investment decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className={`${service.color} p-10 rounded-[32px] flex flex-col items-start transition-transform hover:scale-[1.02] duration-300`}>
            {/* Icon Container */}
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-8">
              {service.icon}
            </div>
            
            <h3 className="text-2xl font-extrabold mb-4 text-[#1C2532]">
              {service.title}
            </h3>
            
            <p className="text-gray-500 mb-10 text-[15px] leading-relaxed">
              {service.description}
            </p>
            
            <button className="mt-auto bg-[#1C2532] text-white px-10 py-4 rounded-xl font-bold w-full hover:bg-opacity-90 transition-all">
              Learn more
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;