import "./App.css"
import Dog from "./components/Dog"
import Background from "./components/Background"
import { Canvas } from "@react-three/fiber"
import React, { useState, useEffect, Suspense } from "react"

export default function App() {
  const [activeImage, setActiveImage] = useState(null)
  const [scrollPercent, setScrollPercent] = useState(0)

  const images = ["tomorrowland", "navy-pier", "msi-chicago", "phone", "kikk", "kennedy", "opera"]

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = window.pageYOffset;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (winScroll / height);
      setScrollPercent(scrolled);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [])

  return (
    <main className="relative w-full min-h-screen bg-black text-white overflow-x-hidden">
      
      {/* 1. BACKGROUND IMAGES (Sirf Hover pe active hongi) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {images.map((img) => (
          <img 
            key={img} 
            src={`/models/${img}.png`} // Path fixed for models folder
            onError={(e) => { e.target.style.display = 'none' }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 
              ${activeImage === img ? "opacity-30 scale-105" : "opacity-0 scale-100"}
            `} 
            alt=""
          />
        ))}
        {/* Overlay Hero section ko black rakhega jab tak hover na ho */}
        <div className={`absolute inset-0 bg-black transition-opacity duration-1000 ${
          activeImage ? "opacity-60" : "opacity-100"
        }`} />
      </div>

      {/* 2. 3D DOG CANVAS */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 3.5], fov: 42 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 5, 5]} intensity={2} />
          <Suspense fallback={null}>
            <Background />
            <Dog activeImage={activeImage} scrollPercent={scrollPercent} />
          </Suspense>
        </Canvas>
      </div>

      {/* 3. UI CONTENT (Hero & Projects) */}
      <div className="relative z-20 w-full">
        
        {/* HERO SECTION - Ye fixed hai, isko touch nahi kiya */}
        <section className="min-h-screen flex flex-col px-10 pt-14">
          <nav className="flex justify-between items-center w-full">
            <div className="text-xl font-bold italic tracking-tighter cursor-pointer">DOGSTUDIO</div>
            <div className="text-red-500 text-xs uppercase tracking-widest font-bold">Our Show reel</div>
            <div className="text-2xl cursor-pointer">☰</div>
          </nav>

          <div className="flex-1 flex flex-col justify-center items-start md:pl-24">
            <h1 className="text-7xl md:text-[4vw] font-light leading-[0.85] uppercase italic tracking-tighter">
              WE <br /> MAKE <br /> GOOD <br /> SHIT
            </h1>
            <div className="mt-8 md:pl-20">
              <p className="max-w-[280px] opacity-60 text-sm font-light border-l border-white/20 pl-4">
                Dogstudio is a multidisciplinary creative studio at the intersection 
                of art, design and technology.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="min-h-screen px-10 md:px-20 py-40 bg-transparent">
          <div className="border-t border-white/10">
            {images.map((img, i) => (
              <div 
                key={img} 
                onMouseEnter={() => setActiveImage(img)} 
                onMouseLeave={() => setActiveImage(null)} 
                className="group flex items-center gap-10 py-14 border-b border-white/10 cursor-pointer opacity-30 hover:opacity-100 transition-all duration-500 hover:pl-8"
              >
                <small className="text-xs uppercase tracking-widest opacity-50 font-mono w-32">
                  2020 — {i % 2 === 0 ? "ONGOING" : "PROJECT"}
                </small>
                <h2 className="text-5xl md:text-7xl font-thin uppercase tracking-tighter group-hover:italic transition-all">
                  {img.replace("-", " ")}
                </h2>
              </div>
            ))}
          </div>
        </section>
        
        <section className="h-[50vh] bg-transparent" />
      </div>
    </main>
  )
}