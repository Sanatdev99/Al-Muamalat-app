import ProgramDetails from "../components/sections/programs/programDetails";
import CourseBrief from "../components/sections/programs/CourseBrief";
import CoursesList from "../components/sections/programs/CoursesList";
import Footer from "../components/layout/Footer";
import PaymentServices from "../components/sections/programs/Paymentservices";
import ProgramServices from "../components/sections/programs/ProgramServices";

const ProgramsPage = () => {
  return (
    <main className="min-h-screen">
      <ProgramDetails />
      <CourseBrief />
      <CoursesList />
      <PaymentServices />
      <ProgramServices />
      <Footer />
      
    </main>
  );
};

export default ProgramsPage;
