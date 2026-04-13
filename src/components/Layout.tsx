import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      {/* Outlet - bu o'zgaruvchan qism. Home, Contact yoki boshqa sahifalar shu yerga kelib tushadi */}
      <main className="flex-grow w-full">
        <Outlet /> 
      </main>
    </div>
  );
};

export default Layout;