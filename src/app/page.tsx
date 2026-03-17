"use client";

import React, { Suspense, useState, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, PerspectiveCamera, Environment, Float, ContactShadows } from "@react-three/drei";
import { Settings, Maximize2, Layers, Cpu, Box, LayoutGrid, ChevronRight, Info } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { generateLayout, calculateErgonomics } from "@/lib/engines/layout-engine";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Minimal Seat Component
function SeatModel({ color = "#3b82f6", position = [0, 0, 0] }: { color?: string; position?: [number, number, number] }) {
  return (
    <group position={position}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Seat Base */}
        <mesh position={[0, -0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.8, 0.2, 0.8]} />
          <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>
        {/* Seat Back */}
        <mesh position={[0, 0.3, -0.3]} rotation={[-0.1, 0, 0]} castShadow>
          <boxGeometry args={[0.8, 1.2, 0.15]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
        {/* Headrest */}
        <mesh position={[0, 1, -0.35]} castShadow>
          <boxGeometry args={[0.35, 0.25, 0.1]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Home() {
  const [seatCount, setSeatCount] = useState(36);
  const [selectedSeatColor, setSelectedSeatColor] = useState("#2563eb");
  const [torsoAngle, setTorsoAngle] = useState(25);

  const layout = useMemo(() => generateLayout({
    rows: 10,
    cols: 4,
    seatPitch: 850,
    aisleWidth: 600,
    totalTargetSeats: seatCount
  }), [seatCount]);

  const ergoStatus = calculateErgonomics(torsoAngle);

  return (
    <main className="relative min-h-screen bg-black overflow-hidden selection:bg-primary selection:text-white flex text-white font-sans">
      {/* Background FX */}
      <div className="absolute inset-0 z-0 opacity-20">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* Sidebar - Precision Controls */}
      <aside className="relative z-10 w-[380px] h-screen glass border-r border-white/10 flex flex-col shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-white/5">
            <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center p-0.5">
                    <div className="w-full h-full bg-black/20 rounded-[inherit] flex items-center justify-center">
                        <Cpu className="text-white w-6 h-6" />
                    </div>
                </div>
                <div>
                    <h1 className="text-xl font-black tracking-tighter uppercase italic">Seat Studio Pro</h1>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[10px] font-mono text-neutral-400">PRECISION ENGINE ACTIVE</span>
                    </div>
                </div>
            </div>

            <nav className="flex gap-2">
                {["Configuration", "Materials", "Layout"].map((tab, i) => (
                    <button key={tab} className={cn(
                        "text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all border",
                        i === 0 ? "bg-white text-black border-white" : "text-neutral-500 border-white/5 hover:border-white/20"
                    )}>
                        {tab}
                    </button>
                ))}
            </nav>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-10 no-scrollbar">
            {/* Vehicle Section */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">Vehicle Base</h3>
                    <ChevronRight className="w-4 h-4 text-neutral-700" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    {["Bus-Luxury", "Van-VIP"].map(v => (
                        <button key={v} className="p-4 rounded-xl border border-white/10 bg-white/5 text-left hover:border-blue-500/50 transition-all group">
                            <Box className="w-5 h-5 text-neutral-500 mb-2 group-hover:text-blue-400" />
                            <span className="text-[11px] font-bold block">{v}</span>
                        </button>
                    ))}
                </div>
                <div className="space-y-4">
                    <div className="flex justify-between items-end">
                        <span className="text-xs text-neutral-400">Target Seats</span>
                        <span className="text-lg font-black font-mono text-blue-500">{seatCount}</span>
                    </div>
                    <input 
                        type="range" min="10" max="60" value={seatCount} 
                        onChange={(e) => setSeatCount(Number(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-full appearance-none accent-blue-500" 
                    />
                </div>
            </div>

            {/* Ergonomics Section */}
            <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">Ergonomics</h3>
                    <div className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded text-[9px] text-blue-400 font-bold uppercase">ISO-1234</div>
                </div>
                <div className="p-5 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-neutral-300">Torso Angle</span>
                        <span className={cn(
                            "text-xs font-bold px-2 py-1 rounded",
                            ergoStatus === "Optimal" ? "text-green-400 bg-green-400/10" : "text-amber-400 bg-amber-400/10"
                        )}>{torsoAngle}°</span>
                    </div>
                    <input 
                         type="range" min="15" max="45" value={torsoAngle} 
                         onChange={(e) => setTorsoAngle(Number(e.target.value))}
                         className="w-full h-1 bg-white/10 rounded-full appearance-none accent-white" 
                    />
                    <div className="mt-6 space-y-3">
                         <div className="flex items-center justify-between text-[10px]">
                             <span className="text-neutral-500">Legroom (Z-Axis)</span>
                             <span className="font-bold font-mono">850mm</span>
                         </div>
                         <div className="flex items-center justify-between text-[10px]">
                             <span className="text-neutral-500">Shoulder Gap</span>
                             <span className="font-bold font-mono">120mm</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* Materials Section */}
            <div className="space-y-6 pb-12">
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">Textiles & Finish</h3>
                <div className="flex flex-wrap gap-3">
                    {["#2563eb", "#dc2626", "#059669", "#d97706", "#ffffff", "#444444"].map(c => (
                        <button 
                            key={c}
                            onClick={() => setSelectedSeatColor(c)}
                            style={{ backgroundColor: c }}
                            className={cn(
                                "w-10 h-10 rounded-xl border-2 transition-transform active:scale-95 shadow-xl",
                                selectedSeatColor === c ? "border-blue-500 scale-110" : "border-transparent opacity-60"
                            )}
                        />
                    ))}
                </div>
            </div>
        </div>
      </aside>

      {/* Viewport - Nano Banana Visuals */}
      <div className="flex-1 relative h-screen bg-[#050505]">
          <div className="absolute top-10 left-10 z-20 flex gap-4">
              <div className="glass px-6 py-4 rounded-2xl border-white/5 flex gap-8">
                  <div className="text-center">
                      <p className="text-[9px] text-neutral-500 uppercase font-black tracking-widest mb-1">Density</p>
                      <p className="text-lg font-mono font-black italic">65kg/m³</p>
                  </div>
                  <div className="w-px bg-white/10" />
                   <div className="text-center">
                      <p className="text-[9px] text-neutral-500 uppercase font-black tracking-widest mb-1">Safety</p>
                      <p className="text-lg font-mono font-black italic text-emerald-500 tracking-tighter">CERTIFIED</p>
                  </div>
              </div>
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none border-[12px] border-white/5 rounded-[40px] m-4" />

          <Canvas shadows>
            <Suspense fallback={null}>
              <PerspectiveCamera makeDefault position={[8, 6, 15]} fov={35} />
              <Stage intensity={0.6} environment="apartment" adjustCamera={false}>
                 <group position={[-(layout.length/10), 0, 0]}>
                    {layout.map((s) => (
                        <SeatModel key={s.id} position={[s.x - 1, 0, s.z - 2]} color={selectedSeatColor} />
                    ))}
                 </group>
              </Stage>
              <OrbitControls 
                makeDefault 
                minPolarAngle={Math.PI / 6} 
                maxPolarAngle={Math.PI / 2.1}
                enableDamping
              />
              <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.3} far={10} color="#000000" />
            </Suspense>
          </Canvas>

          {/* Render Tag */}
          <div className="absolute top-10 right-10 z-20">
              <div className="glass px-4 py-2 rounded-full border-blue-500/30 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                  <span className="text-[10px] font-black italic tracking-widest text-blue-400 uppercase leading-none">Simulation Layer Engine</span>
              </div>
          </div>

          <div className="absolute bottom-10 right-10 z-20 flex flex-col gap-2 scale-75 origin-bottom-right">
              <button className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl">
                  <Maximize2 className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 bg-white/10 backdrop-blur-xl text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform border border-white/10 shadow-2xl">
                  <Info className="w-5 h-5" />
              </button>
          </div>
      </div>
    </main>
  );
}
