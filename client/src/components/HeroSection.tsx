import { useState } from "react";
import { motion } from "framer-motion";
import SoftAurora from "./SoftAurora";

export default function HeroSection() {
  const [hoveredPanel, setHoveredPanel] = useState<"left" | "right" | null>(null);

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
      
      {/* Background WebGL Shader */}
      <SoftAurora
        speed={0.6}
        scale={1.5}
        brightness={1}
        color1="#f7f7f7"
        color2="#e100ff"
        noiseFrequency={2.5}
        noiseAmplitude={1}
        bandHeight={0.5}
        bandSpread={1}
        octaveDecay={0.1}
        layerOffset={0}
        colorSpeed={1}
        enableMouseInteraction
        mouseInfluence={0.25}
      />
      
      {/* Global Background Glows (Desktop & Mobile Adaptive) */}
      <div 
        className={`absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(0,208,132,0.15)_0%,transparent_60%)] lg:bg-[radial-gradient(circle_at_35%_50%,rgba(0,208,132,0.15)_0%,transparent_60%)] pointer-events-none transition-opacity duration-700 ease-out z-0 ${
          hoveredPanel === "left" ? "opacity-100" : "opacity-0"
        }`}
      />
      <div 
        className={`absolute inset-0 bg-[radial-gradient(circle_at_50%_75%,rgba(168,85,247,0.15)_0%,transparent_60%)] lg:bg-[radial-gradient(circle_at_65%_50%,rgba(168,85,247,0.15)_0%,transparent_60%)] pointer-events-none transition-opacity duration-700 ease-out z-0 ${
          hoveredPanel === "right" ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Flex Content Layout Container */}
      <div className="relative w-full h-full flex flex-col lg:flex-row z-10">
        
        {/* Left Panel - Mercurial Superfly */}
        <motion.div 
          className="relative w-full lg:w-1/2 h-1/2 lg:h-full flex items-end p-6 lg:p-16 overflow-visible group cursor-pointer"
          whileHover="hover"
          onMouseEnter={() => setHoveredPanel("left")}
          onMouseLeave={() => setHoveredPanel(null)}
        >
          {/* Left Boot Image */}
          <motion.div
            className="absolute w-full h-full inset-0 pointer-events-none z-10"
            variants={{
              hover: { scale: 1.05, y: -15, rotate: -2 }
            }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <img 
              src="/imgs/hero-chuteira-2.png" 
              alt="Nike Mercurial Superfly" 
              className="absolute left-1/2 lg:left-auto lg:right-[-15%] xl:right-[-10%] top-[40%] lg:top-1/2 -translate-x-1/2 lg:-translate-x-0 -translate-y-1/2 w-auto h-[65%] lg:h-[85%] max-h-[500px] lg:max-h-[750px] object-contain drop-shadow-[0_20px_40px_rgba(0,208,132,0.2)]"
            />
          </motion.div>

          {/* Content (Bottom Left) */}
          <div className="relative z-20 space-y-4 max-w-sm lg:max-w-md select-none text-left">
            <div className="space-y-1">
              <span className="text-xs lg:text-sm font-semibold text-gray-400 tracking-wider uppercase">
                Mercurial Superfly
              </span>
              <h2 className="text-2xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                Designed for fast sprints.
              </h2>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-2 bg-white text-black font-semibold rounded-full text-xs lg:text-sm hover:bg-white/90 active:scale-95 transition-all">
                Explore
              </button>
              <button className="px-6 py-2 border border-white text-white font-semibold rounded-full text-xs lg:text-sm bg-transparent hover:bg-white/10 active:scale-95 transition-all">
                Shop
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Panel - Mercurial Vapor */}
        <motion.div 
          className="relative w-full lg:w-1/2 h-1/2 lg:h-full flex items-end justify-end p-6 lg:p-16 overflow-visible group cursor-pointer"
          whileHover="hover"
          onMouseEnter={() => setHoveredPanel("right")}
          onMouseLeave={() => setHoveredPanel(null)}
        >
          {/* Right Boot Image */}
          <motion.div
            className="absolute w-full h-full inset-0 pointer-events-none z-10"
            variants={{
              hover: { scale: 1.05, y: -15, rotate: 2 }
            }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <img 
              src="/imgs/hero-chuteira-1.png" 
              alt="Nike Mercurial Vapor" 
              className="absolute left-1/2 lg:left-[-15%] xl:left-[-10%] top-[40%] lg:top-1/2 -translate-x-1/2 lg:-translate-x-0 -translate-y-1/2 w-auto h-[65%] lg:h-[85%] max-h-[500px] lg:max-h-[750px] object-contain drop-shadow-[0_20px_40px_rgba(168,85,247,0.2)]"
            />
          </motion.div>

          {/* Content (Bottom Right) */}
          <div className="relative z-20 space-y-4 max-w-sm lg:max-w-md select-none text-right flex flex-col items-end">
            <div className="space-y-1">
              <span className="text-xs lg:text-sm font-semibold text-gray-400 tracking-wider uppercase">
                Mercurial Vapor
              </span>
              <h2 className="text-2xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                Designed for quick cuts.
              </h2>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-2 bg-white text-black font-semibold rounded-full text-xs lg:text-sm hover:bg-white/90 active:scale-95 transition-all">
                Explore
              </button>
              <button className="px-6 py-2 border border-white text-white font-semibold rounded-full text-xs lg:text-sm bg-transparent hover:bg-white/10 active:scale-95 transition-all">
                Shop
              </button>
            </div>
          </div>
        </motion.div>

      </div>

    </section>
  );
}


