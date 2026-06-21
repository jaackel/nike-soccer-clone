import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navLinks = [
    { label: "Cleats", href: "#", hasDropdown: true },
    { label: "Nations", href: "#", hasDropdown: true },
    { label: "Athletes", href: "#", hasDropdown: true },
    { label: "Clubs", href: "#", hasDropdown: true },
    { label: "Shop All", href: "#", hasDropdown: false },
  ];

  const renderDropdownContent = (label: string) => {
    if (label === "Cleats") {
      return (
        <div className="flex gap-16 py-8 px-12 max-w-5xl mx-auto text-left">
          {/* Left Links Column */}
          <div className="flex flex-col gap-4 min-w-[150px]">
            <a href="#" className="text-white hover:text-[#ff007f] font-bold text-lg transition-colors">Mercurial</a>
            <a href="#" className="text-white/70 hover:text-[#ff007f] text-sm font-semibold transition-colors">Phantom</a>
            <a href="#" className="text-white/70 hover:text-[#ff007f] text-sm font-semibold transition-colors">Tiempo</a>
            <div className="h-[1px] bg-white/10 my-2" />
            <a href="#" className="text-white/70 hover:text-[#ff007f] text-sm font-semibold transition-colors">Shop All</a>
          </div>
          
          {/* Right Product Grid */}
          <div className="flex gap-8 flex-1">
            <a href="#" className="flex-1 group flex flex-col gap-3">
              <div className="bg-neutral-900/50 rounded-xl p-4 overflow-hidden border border-white/5 group-hover:border-white/10 transition-all flex items-center justify-center">
                <img 
                  src="https://static.nike.com/a/images/w_1536,c_limit/9f58d1da-d34d-43aa-bb73-0d195699161a/image.png" 
                  alt="Superfly"
                  className="w-full h-28 object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm tracking-wide">Superfly</h4>
                <p className="text-xs text-gray-400">Fast Sprints</p>
              </div>
            </a>
            <a href="#" className="flex-1 group flex flex-col gap-3">
              <div className="bg-neutral-900/50 rounded-xl p-4 overflow-hidden border border-white/5 group-hover:border-white/10 transition-all flex items-center justify-center">
                <img 
                  src="https://static.nike.com/a/images/w_1536,c_limit/6218717c-8332-4adc-97b2-682911936ed1/image.png" 
                  alt="Vapor"
                  className="w-full h-28 object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm tracking-wide">Vapor</h4>
                <p className="text-xs text-gray-400">Quick Cuts</p>
              </div>
            </a>
          </div>
        </div>
      );
    }

    if (label === "Nations") {
      const nations = [
        { name: "USA", image: "https://static.nike.com/a/images/w_960,c_limit/89a8214d-b61d-4d4c-9aca-a4d55786b22d/image.png" },
        { name: "England", image: "https://static.nike.com/a/images/w_960,c_limit/04fa34d4-2e96-4c95-8599-c8452f79cd49/image.png" },
        { name: "France", image: "https://static.nike.com/a/images/w_960,c_limit/48ebcdb3-aa51-4003-a92c-7939005da91e/image.png" },
        { name: "Brazil", image: "https://static.nike.com/a/images/w_960,c_limit/5fb6d8a6-f4df-4613-8fe0-f9cec87de4d1/image.png" },
        { name: "Nigeria", image: "https://static.nike.com/a/images/w_960,c_limit/903e3feb-ef4b-4dc7-8962-7fd62c97c988/image.png" },
        { name: "Netherlands", image: "https://static.nike.com/a/images/w_960,c_limit/54a241c1-a154-4e6a-8e0b-3e10bc31137d/image.png" },
        { name: "Australia", image: "https://static.nike.com/a/images/w_960,c_limit/1be9d7e4-a5b9-4325-b2e5-6f223d4ba4e5/image.png" },
        { name: "Uruguay", image: "https://static.nike.com/a/images/w_960,c_limit/70e8ec2c-4490-4b08-bd26-6152a4140cb8/image.png" },
        { name: "South Korea", image: "https://static.nike.com/a/images/w_960,c_limit/b4c37420-05e4-48ca-a97b-ea54bb7c06ea/image.png" },
        { name: "Canada", image: "https://static.nike.com/a/images/w_960,c_limit/1fede79e-5e2d-429d-8643-7ced92d59641/image.png" },
        { name: "China", image: "https://static.nike.com/a/images/w_960,c_limit/b7405257-a570-44b0-b473-2c9cb761071c/image.png" },
        { name: "Croatia", image: "https://static.nike.com/a/images/w_960,c_limit/ec95c8a5-1dce-497d-a36f-d51352b72014/image.png" },
        { name: "Finland", image: "https://static.nike.com/a/images/w_960,c_limit/36c1b7fb-730f-4121-b9f1-7fe6dbee811c/image.png" },
        { name: "Norway", image: "https://static.nike.com/a/images/w_960,c_limit/ea370dc3-fb22-41d4-a40b-e977e5531be9/image.png" },
        { name: "Poland", image: "https://static.nike.com/a/images/w_960,c_limit/67124754-8f7c-4a6d-bf82-0d0f5e5a7844/image.png" },
        { name: "Slovenia", image: "https://static.nike.com/a/images/w_960,c_limit/4a483b88-14d0-416b-951c-c18756812603/image.png" },
        { name: "Turkiye", image: "https://static.nike.com/a/images/w_960,c_limit/a6cc0815-acf3-4ddd-aada-cbb4620ceb98/image.png" },
      ];
      return (
        <div className="py-8 px-12 max-w-6xl mx-auto text-left">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6">
            {nations.map((nation) => (
              <a key={nation.name} href="#" className="flex items-center gap-3 group">
                <img 
                  src={nation.image} 
                  alt={nation.name} 
                  className="w-8 h-8 rounded-full object-cover border border-white/10 group-hover:border-[#ff007f] transition-all" 
                />
                <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">{nation.name}</span>
              </a>
            ))}
            <a href="#" className="col-span-2 flex items-center justify-center p-3 border border-dashed border-white/20 rounded-xl hover:border-[#ff007f] hover:bg-white/5 transition-all text-sm font-bold text-[#ff007f] hover:text-white">
              Shop All Nations
            </a>
          </div>
        </div>
      );
    }

    if (label === "Athletes") {
      const athletes = [
        { name: "Kylian Mbappé", image: "https://static.nike.com/a/images/w_960,c_limit/86373cc5-67df-4e55-848c-a98fb081bb2b/image.png" },
        { name: "Alexia Putellas", image: "https://static.nike.com/a/images/w_960,c_limit/b1524c56-efa8-410a-aeef-d25e5fb73b49/image.png" },
        { name: "Cole Palmer", image: "https://static.nike.com/a/images/w_960,c_limit/d3da9c5f-6b1b-4af4-a2cd-361c9ccd954d/image.png" },
        { name: "Erling Haaland", image: "https://static.nike.com/a/images/w_960,c_limit/01f57a4a-f65e-459c-9789-d0e36308ae51/image.png" },
        { name: "Kerolin Nicoli", image: "https://static.nike.com/a/images/w_960,c_limit/2bf13151-709a-4c4a-8b52-eac0a699f926/image.png" },
        { name: "Sam Kerr", image: "https://static.nike.com/a/images/w_960,c_limit/a9b6af5e-93ee-4d15-8c17-aa47ce381278/image.png" },
        { name: "Vini Jr.", image: "https://static.nike.com/a/images/w_960,c_limit/4d81bbad-c70f-433f-9b31-4fbf24ffb53a/image.png" },
        { name: "Cristiano Ronaldo", image: "https://static.nike.com/a/images/w_960,c_limit/cb9d24c7-2191-4bb5-bb96-2252d39ffeec/image.png" },
      ];
      return (
        <div className="py-8 px-12 max-w-6xl mx-auto text-left">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6">
            {athletes.map((athlete) => (
              <a key={athlete.name} href="#" className="flex flex-col items-center gap-3 group text-center">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-white/10 group-hover:border-[#ff007f] transition-all">
                  <img 
                    src={athlete.image} 
                    alt={athlete.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                  />
                </div>
                <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors leading-snug">{athlete.name}</span>
              </a>
            ))}
          </div>
        </div>
      );
    }

    if (label === "Clubs") {
      const clubs = [
        { name: "Paris Saint-Germain", image: "https://static.nike.com/a/images/w_960,c_limit/dfef9e12-6015-4583-a81a-31a7f0d593db/image.png" },
        { name: "FC Barcelona", image: "https://static.nike.com/a/images/w_960,c_limit/2325776f-e93a-4e04-bdba-3d5f311444b3/image.png" },
        { name: "Inter Milan", image: "https://static.nike.com/a/images/w_960,c_limit/2665586a-7791-4fe3-96ba-fb24d2bf896c/image.png" },
        { name: "Chelsea FC", image: "https://static.nike.com/a/images/w_960,c_limit/a8b7fa75-2c2f-4698-bdd3-e2ed37a8ba99/image.png" },
        { name: "Atletico Madrid", image: "https://static.nike.com/a/images/w_960,c_limit/bab4c5d5-e18b-43e1-ade2-b2278b38446e/image.png" },
        { name: "Tottenham Hotspur", image: "https://static.nike.com/a/images/w_960,c_limit/15bb4efc-2af5-406d-8343-8ab7976fb885/image.png" },
        { name: "Corinthians", image: "https://static.nike.com/a/images/w_960,c_limit/40ddad9e-9054-4393-b885-33d94d05a3c3/image.png" },
        { name: "Pumas", image: "https://static.nike.com/a/images/w_960,c_limit/954b595e-cabd-4996-93b8-013a4f973a90/image.png" },
      ];
      return (
        <div className="py-8 px-12 max-w-6xl mx-auto text-left">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6">
            {clubs.map((club) => (
              <a key={club.name} href="#" className="flex flex-col items-center gap-3 group text-center">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-white/10 group-hover:border-[#ff007f] transition-all bg-white/5 flex items-center justify-center p-2">
                  <img 
                    src={club.image} 
                    alt={club.name} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
                  />
                </div>
                <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors leading-snug">{club.name}</span>
              </a>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        activeDropdown 
          ? "bg-black/95 backdrop-blur-md border-b border-white/10" 
          : "bg-transparent border-none"
      }`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="container mx-auto px-4 py-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center">
          <img
            src="/imgs/nike-soccer1.png"
            alt="Nike Soccer"
            className="h-6 md:h-8 object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#ff007f] hover:text-white transition-colors duration-200 text-sm font-semibold tracking-wide py-2"
              onMouseEnter={() => {
                if (link.hasDropdown) {
                  setActiveDropdown(link.label);
                } else {
                  setActiveDropdown(null);
                }
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Empty space placeholder for layout balance */}
        <div className="hidden md:block w-32" />

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#ff007f] hover:text-white transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Dropdown Container */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-b border-white/10 z-40 shadow-2xl"
          >
            {renderDropdownContent(activeDropdown)}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-black/95 backdrop-blur-md px-4 py-4 space-y-4 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.label} className="space-y-2">
              <a
                href={link.href}
                className="block text-[#ff007f] hover:text-white transition-colors text-sm font-semibold"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}


