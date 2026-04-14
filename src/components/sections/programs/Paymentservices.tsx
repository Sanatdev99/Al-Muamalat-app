import { Check } from "lucide-react";

const services = [
    {
        title: "Space for creative ideas",
        desc: "Cyber Square nourishes young aspiring minds to get a clear vision of their ideas. We guide them in analyzing and building their vision and ideas into reality."
    },
    {
        title: "Engaging and fun curriculum",
        desc: "Our goal is to create an engaging system that provides exciting activities so children can understand the programming concepts thoroughly so that they can perform them on their own."
    },
    {
        title: "Professional teaching methods",
        desc: "We professionals at Cyber Square have developed an in-depth understanding in how to teach kids and how to code. Moreover, we believe in exposing kids to real programming languages."
    }
];

const paymentFeatures = [
    "Space for creative ideas",
    "Engaging and fun curriculum",
    "Professional teaching methods",
    "Learn from AI & Data Science experts",
    "Courses by IIT, NIT, and IIM alumni",
    "UK certification upon completion",
    "Personalized one-to-one training"
];

const PaymentServices = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-[130px]">
                <div className="flex flex-col lg:flex-row rounded-[40px] overflow-hidden shadow-2xl shadow-gray-200/50 border border-gray-100">

                    {/* Left Side: Our Services */}
                    <div className="lg:w-1/2 bg-[#008F81] p-10 md:p-16 text-white">
                        <h2 className="text-4xl font-black mb-12">Our Services</h2>
                        <div className="space-y-10">
                            {services.map((service, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="mt-1 flex-shrink-0">
                                        <Check className="w-6 h-6 stroke-[3px]" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                                        <p className="text-white/80 leading-relaxed">
                                            {service.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Payment */}
                    <div className="lg:w-1/2 bg-white p-10 md:p-16 flex flex-col justify-between">
                        <div>
                            <h2 className="text-4xl font-black text-[#1C2532] mb-12">Payment</h2>
                            <ul className="space-y-5">
                                {paymentFeatures.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-4 text-lg text-[#1C2532] font-medium">
                                        <div className="w-2 h-2 bg-[#008F81] rounded-full" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button className="mt-12 w-full md:w-max bg-[#008F81] text-white px-12 py-5 rounded-2xl font-bold text-xl hover:bg-[#007a6e] transition-all shadow-lg shadow-[#008f81]/20">
                            Purchase Now
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default PaymentServices;