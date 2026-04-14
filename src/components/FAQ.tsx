import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const faqs = [
  {
    question: "Will I receive lifetime access to the courses?",
    answer: "Our platform includes downloadable resources such as PDFs and worksheets to help you study and teach effectively."
  },
  {
    question: "Can I use the materials for community teaching?",
    answer: "Yes, our resources are designed to be versatile for both personal study and community-based educational sessions."
  },
  {
    question: "Is there a free trial for the courses?",
    answer: "We offer several introductory modules for free so you can experience our teaching style before committing."
  },
  {
    question: "Who can benefit from these courses?",
    answer: "Our courses are tailored for everyone from students and professionals to anyone interested in ethical finance."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[130px]">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] font-black text-[#1C2532] mb-4">Frequently asked questions</h2>
          <p className="text-gray-600 text-lg">If you have any further questions, please contact us</p>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className={`cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                openIndex === index 
                ? 'border-[#008F81] bg-white' 
                : 'border-gray-200 bg-white hover:border-gray-600'
              }`}
            >
              <div className="flex justify-between items-center gap-4">
                <h4 className="text-lg font-bold text-[#1C2532]">{faq.question}</h4>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <X className="w-5 h-5 text-[#1C2532]" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>
              
              {/* Answer with smooth transition */}
              <div className={`overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'max-h-40 mt-4 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <p className="text-gray-600 leading-relaxed italic">
                  "{faq.answer}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;