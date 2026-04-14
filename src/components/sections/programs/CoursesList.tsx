import CourseCard from "./CourseCard";

const courses = [
  {
    category: "Islamic Banking",
    title: "Foundations of Islamic Banking & Finance",
    rating: 4.8,
    reviews: 1240,
    price: 49,
    image: "https://picsum.photos/seed/islamic-banking/160/160",
  },
  {
    category: "Investment",
    title: "Halal Investment Strategies & Portfolio Management",
    rating: 4.7,
    reviews: 980,
    price: 59,
    image: "https://picsum.photos/seed/investment/160/160",
  },
  {
    category: "Shariah Law",
    title: "Shariah Compliance & Audit in Financial Services",
    rating: 4.9,
    reviews: 760,
    price: 69,
    image: "https://picsum.photos/seed/shariah/160/160",
  },
  {
    category: "Wealth Management",
    title: "Islamic Wealth Management & Zakat Planning",
    rating: 4.6,
    reviews: 540,
    price: 39,
    image: "https://picsum.photos/seed/wealth/160/160",
  },
  {
    category: "Risk Management",
    title: "Risk Management in Islamic Financial Institutions",
    rating: 4.7,
    reviews: 430,
    price: 55,
    image: "https://picsum.photos/seed/risk/160/160",
  },
  {
    category: "Certification",
    title: "Certified Islamic Finance Professional (CIFP) Prep",
    rating: 5.0,
    reviews: 320,
    price: 89,
    image: "https://picsum.photos/seed/certification/160/160",
  },
];

const CoursesList = () => {
  return (
    <section className="py-16 bg-[#F4F9FF]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[130px]">
        <h2 className="text-[40px] font-black text-[#1C2532] text-center mb-12">
          Most Popular Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesList;
