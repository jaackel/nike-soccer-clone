import React from "react";
import ChromaGrid, { ChromaItem } from "./ChromaGrid";

export default function RepYourTeam() {
  const teamItems: ChromaItem[] = [
    {
      image: "/imgs/rep-your-team/shop-norway.png",
      title: "Norway",
      subtitle: "Shop official Norway products",
      handle: "Erling Haaland",
      borderColor: "#EF4444",
      gradient: "linear-gradient(145deg, rgba(239, 68, 68, 0.15), rgba(0, 0, 0, 0.8))",
      url: "#",
    },
    {
      image: "/imgs/rep-your-team/shop-france.png",
      title: "France",
      subtitle: "Shop official France products",
      handle: "Kylian Mbappé",
      borderColor: "#2563EB",
      gradient: "linear-gradient(145deg, rgba(37, 99, 235, 0.15), rgba(0, 0, 0, 0.8))",
      url: "#",
    },
    {
      image: "/imgs/rep-your-team/shop-brasil.png",
      title: "Brazil",
      subtitle: "Shop official Brazil products",
      handle: "Vinicius Jr.",
      borderColor: "#EAB308",
      gradient: "linear-gradient(145deg, rgba(234, 179, 8, 0.15), rgba(0, 0, 0, 0.8))",
      url: "#",
    },
    {
      image: "/imgs/rep-your-team/shop-england.png",
      title: "England",
      subtitle: "Shop official England products",
      handle: "Three Lions",
      borderColor: "#DC2626",
      gradient: "linear-gradient(145deg, rgba(220, 38, 38, 0.15), rgba(0, 0, 0, 0.8))",
      url: "#",
    },
    {
      image: "/imgs/rep-your-team/shop-netherlands.png",
      title: "Netherlands",
      subtitle: "Shop official Netherlands products",
      handle: "Oranje",
      borderColor: "#F97316",
      gradient: "linear-gradient(145deg, rgba(249, 115, 22, 0.15), rgba(0, 0, 0, 0.8))",
      url: "#",
    },
    {
      image: "/imgs/rep-your-team/shop-uruguay.png",
      title: "Uruguay",
      subtitle: "Shop official Uruguay products",
      handle: "La Celeste",
      borderColor: "#06B6D4",
      gradient: "linear-gradient(145deg, rgba(6, 182, 212, 0.15), rgba(0, 0, 0, 0.8))",
      url: "#",
    },
    {
      image: "/imgs/rep-your-team/shop-usa.png",
      title: "United States",
      subtitle: "Shop official USMNT products",
      handle: "USMNT",
      borderColor: "#1E3A8A",
      gradient: "linear-gradient(145deg, rgba(30, 58, 138, 0.15), rgba(0, 0, 0, 0.8))",
      url: "#",
    },
  ];

  return (
    <section className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Decorative background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            Rep Your Team
          </h2>
          <p className="text-gray-400 mt-3 text-sm lg:text-base max-w-md">
            Torça pela sua seleção com o manto oficial Nike Soccer. Movimente o mouse para revelar as cores vibrantes de cada equipe.
          </p>
        </div>
        
        {/* Aesthetic design element */}
        <div className="hidden md:flex items-center gap-2 text-xs font-semibold tracking-widest text-zinc-500 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live Interactive Grid
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <ChromaGrid 
          items={teamItems}
          radius={280}
          damping={0.4}
          fadeOut={0.5}
          columns={4}
          rows={2}
        />
      </div>
    </section>
  );
}
