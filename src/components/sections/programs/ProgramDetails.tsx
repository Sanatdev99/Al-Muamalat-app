import { CheckCircle2 } from "lucide-react";

const learningPoints = [
  "Gain a comprehensive understanding of Islamic finance principles and ethics.",
  "Build a portfolio with 10+ real-world projects in Islamic financial services.",
  "Learn to develop and manage Sharia-compliant financial products.",
  "Master key concepts in Islamic banking, investment, and wealth management.",
  "Understand the fundamentals of risk management in Islamic finance.",
  "Develop skills to work as an Islamic finance consultant."
];

const benefits = [
  "Lifetime access",
  "Video lessons",
  "Tests",
  "Projects",
  "Downloadable resources",
  "Access via mobile device"
];

const ProgramDetails = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[130px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* What you'll learn */}
          <div className="bg-[#F4F9FF] rounded-[32px] p-8 md:p-12">
            <h2 className="text-3xl font-black text-[#1C2532] text-center mb-10">
              What you'll learn
            </h2>
            <ul className="space-y-6">
              {learningPoints.map((point, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-[#1C2532] mt-1 flex-shrink-0" />
                  <p className="text-[#1C2532] leading-relaxed font-medium">{point}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Why study here */}
          <div className="bg-[#F4F9FF] rounded-[32px] p-8 md:p-12">
            <h2 className="text-3xl font-black text-[#1C2532] text-center mb-10 leading-tight">
              Why should you study at <br /> "AL-MUAMALAT"?
            </h2>
            <ul className="space-y-6">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex gap-4 items-center">
                  <div className="w-2 h-2 bg-black rounded-full" />
                  <p className="text-[#1C2532] text-lg font-medium">{benefit}</p>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProgramDetails;