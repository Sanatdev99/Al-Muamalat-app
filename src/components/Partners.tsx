const partnersRow1 = [
  { name: "American Express", url: "https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" },
  { name: "Western Union", url: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Western_Union_logo.svg" },
  { name: "Klarna", url: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Klarna_Logo_black.svg" },
  { name: "Skrill", url: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Skrill_logo.svg" },
  { name: "Stripe", url: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" },
];

const partnersRow2 = [
  { name: "PayPal", url: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" },
  { name: "Visa", url: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" },
  { name: "Mastercard", url: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" },
  { name: "Amazon", url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Apple Pay", url: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" },
];

const Partners = () => {
  const LogoCard = ({ logo }: { logo: { name: string; url: string } }) => (
    <div className="min-w-[200px] h-28 bg-white border border-gray-100 rounded-2xl flex items-center justify-center p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <img 
        src={logo.url} 
        alt={logo.name} 
        className="max-h-12 w-full object-contain filter-none opacity-100" 
      />
    </div>
  );

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 mb-16 text-center">
        {/* Styled Pagination Dots */}
        <div className="flex justify-center gap-2 mb-8">
          <div className="w-8 h-2 bg-[#008F81] rounded-full" />
          <div className="w-2 h-2 bg-gray-200 rounded-full" />
          <div className="w-2 h-2 bg-gray-200 rounded-full" />
        </div>
        <h2 className="text-[40px] font-black text-[#1C2532] tracking-tight">
          Our Partners and Clients
        </h2>
      </div>

      <div className="flex flex-col gap-8">
        {/* First Row: Moving Left using Tailwind 4 animate utility */}
        <div className="flex animate-scroll-left whitespace-nowrap gap-8">
          {[...partnersRow1, ...partnersRow1, ...partnersRow1].map((logo, i) => (
            <LogoCard key={`r1-${i}`} logo={logo} />
          ))}
        </div>

        {/* Second Row: Moving Right */}
        <div className="flex animate-scroll-right whitespace-nowrap gap-8">
          {[...partnersRow2, ...partnersRow2, ...partnersRow2].map((logo, i) => (
            <LogoCard key={`r2-${i}`} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;