import { FaYoutube, FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from "../../assests/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#008F81] py-16 text-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[130px] flex flex-col items-center">
        
        {/* Logo and Branding */}
        <div className="flex flex-col items-center mb-10">
          <img src={logo} alt="Al-Muamalat Logo" className="h-12 mb-2 brightness-0 invert" />
          <h2 className="text-2xl font-bold tracking-tight">Al-Muamalat</h2>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-8 md:gap-12 mb-10">
          {["Home", "About", "Service", "Contact Us"].map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace(' ', '-')}`} 
              className="text-lg hover:opacity-80 transition-opacity"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex gap-6 mb-12">
          {[
            { Icon: FaYoutube, href: "#" },
            { Icon: FaFacebook, href: "#" },
            { Icon: FaXTwitter, href: "#" },
            { Icon: FaInstagram, href: "#" }
          ].map(({ Icon, href }, index) => (
            <a 
              key={index} 
              href={href} 
              className="p-2 hover:scale-110 transition-transform"
            >
              <Icon size={24} />
            </a>
          ))}
        </div>

        {/* Divider and Copyright */}
        <div className="w-full pt-8 border-t border-white/20 text-center">
          <p className="opacity-80">
            Copyright {currentYear} Al-Muamalat Studio
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;