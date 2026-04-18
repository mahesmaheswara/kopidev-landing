/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  Coffee, 
  Code2, 
  Terminal, 
  Cpu, 
  Zap, 
  Users, 
  MessageSquare, 
  ChevronRight, 
  Github, 
  Twitter, 
  Instagram,
  Sparkles,
  Command,
  Layout,
  Layers,
  Globe
} from "lucide-react";
import React, { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-dark py-4 border-b border-white/10" : "py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-coffee-main rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-coffee-main/20">
            <Coffee className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tight">Kopi<span className="text-coffee-main">Dev</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-80">
          <a href="#features" className="hover:text-coffee-main transition-colors">Features</a>
          <a href="#journey" className="hover:text-coffee-main transition-colors">Journey</a>
          <a href="#showcase" className="hover:text-coffee-main transition-colors">Showcase</a>
          <a href="#community" className="hover:text-coffee-main transition-colors">Community</a>
        </div>

        <button className="glass px-5 py-2 rounded-lg text-sm font-semibold hover:bg-coffee-main hover:text-white transition-all duration-300 border border-white/20 uppercase tracking-wider">
          Get Started
        </button>
      </div>
    </nav>
  );
};

const SteamEffect = () => {
  return (
    <div className="absolute top-0 flex gap-4 pointer-events-none opacity-20">
      {[...Array(5)].map((_, i) => (
        <div 
          key={i}
          className="steam-particle w-8 h-8 rounded-full bg-gradient-to-t from-coffee-beige to-transparent blur-xl"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
    </div>
  );
};

const SnippetCard = ({ code, label }: { code: string; label: string }) => (
  <div className="bg-[#1A1A1C] rounded-xl p-6 font-mono text-[10px] sm:text-xs border border-white/[0.08] relative overflow-hidden group shadow-2xl">
    <div className="flex items-center gap-1.5 mb-4 opacity-30">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
      <span className="ml-2 text-[10px] uppercase tracking-widest">{label}</span>
    </div>
    <div className="text-coffee-beige/90 leading-relaxed">
      {code.split('\n').map((line, i) => (
        <div key={i} className="flex gap-4">
          <span className="opacity-20 select-none w-4">{i + 1}</span>
          <code className="flex-1 whitespace-pre">{line}</code>
        </div>
      ))}
    </div>
    <div className="absolute inset-0 bg-gradient-to-tr from-coffee-main/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
  </div>
);

const SectionHeading = ({ children, title, subtitle }: { children?: React.ReactNode; title: string; subtitle: string }) => (
  <div className="flex flex-col items-center text-center mb-16 px-4">
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-coffee-main font-mono text-xs uppercase tracking-[0.3em] mb-4 bg-coffee-main/10 px-4 py-1.5 rounded-full border border-coffee-main/20"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-display font-bold max-w-2xl leading-tight"
    >
      {title}
    </motion.h2>
    {children}
  </div>
);

// --- Main App ---

export default function App() {
  const { scrollYProgress } = useScroll();

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div className="relative min-h-screen selection:bg-neon-purple/30 selection:text-white overflow-hidden">
      <Navbar />
      
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-coffee-main/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-purple/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:40px_40px] opacity-40" />
      </div>

      <main className="relative z-10">
        
        {/* 1. Hero Section */}
        <section className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center relative overflow-hidden">
          <motion.div 
            style={{ y: heroY, opacity: heroOpacity }}
            className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-8 p-3 glass-dark rounded-2xl relative"
            >
              <SteamEffect />
              <div className="w-16 h-16 bg-gradient-to-br from-coffee-main to-coffee-light rounded-xl flex items-center justify-center shadow-2xl shadow-coffee-main/40">
                <Coffee className="text-white w-8 h-8" />
              </div>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-6xl md:text-7xl lg:text-[72px] font-display font-extrabold tracking-tighter leading-[1] mb-8 hero-gradient-text"
            >
              KOPI<br />
              NGOPI<br />
              SOLUSI
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-xl text-coffee-beige/70 max-w-lg mb-12 font-outfit"
            >
              Ketika ide datang di jam yang tak biasa, kami sudah siap meraciknya. Dari secangkir kopi, hingga sistem yang menggerakkan bisnismu.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 items-center"
            >
              <button className="group relative px-8 py-4 bg-coffee-main rounded-lg font-bold text-white btn-shadow hover:brightness-110 transition-all duration-300">
                <span className="relative z-10 flex items-center gap-2">
                  Kerjasama dengan kami <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="flex items-center gap-2 px-8 py-4 glass rounded-lg font-bold hover:bg-white/5 transition-all duration-300 border border-white/[0.08]">
                Hasil kerja kami
              </button>
            </motion.div>
          </motion.div>

          {/* Floating UI Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [5, 2, 5]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[20%] left-[10%] hidden lg:block"
            >
              <SnippetCard 
                label="brew.config.ts"
                code={`export default {\n  temp: 94,\n  pressure: 9,\n  beans: "Ethopian-Yirg"\n}`}
              />
            </motion.div>
            
            <motion.div 
              animate={{ 
                y: [0, 20, 0],
                rotate: [-5, -2, -5]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[20%] right-[10%] hidden lg:block"
            >
              <div className="glass-dark p-6 rounded-2xl w-64 border border-white/5 space-y-4">
                <div className="flex justify-between items-center text-xs opacity-50">
                  <span>Current Roast</span>
                  <Zap className="w-3 h-3 text-yellow-400" />
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "75%" }}
                    className="h-full bg-coffee-main" 
                  />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-neon-purple" />
                  </div>
                  <div>
                    <div className="text-sm font-bold tracking-tight">AI Roast Analysis</div>
                    <div className="text-[10px] opacity-40">Profile: Floral, Citrus nodes</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Curly Brackets Background */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 text-[400px] font-display font-light text-coffee-main opacity-[0.03] select-none pointer-events-none leading-none">
              {"{"}
            </div>
            <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 text-[400px] font-display font-light text-coffee-main opacity-[0.03] select-none pointer-events-none leading-none">
              {"}"}
            </div>
          </div>
        </section>

        {/* 2. Features Grid */}
        <section id="features" className="py-24 px-6 relative bg-[#0C0C0D]">
          <div className="max-w-7xl mx-auto">
            <SectionHeading 
              subtitle="Racikan Teknologi" 
              title="Dengan tools modern, kami meracik solusi yang siap dipakai dan berkembang."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Cpu className="w-6 h-6 text-coffee-main" />,
                  title: "API & Sistem Cerdas",
                  desc: "Bangun dan kelola sistem dengan arsitektur modern. Presisi dalam setiap proses, dari backend hingga integrasi."
                },
                {
                  icon: <Globe className="w-6 h-6 text-neon-purple" />,
                  title: "Koneksi Tanpa Batas",
                  desc: "Integrasikan bisnismu dengan berbagai layanan dan platform secara fleksibel dan scalable."
                },
                {
                  icon: <Layout className="w-6 h-6 text-neon-cyan" />,
                  title: "UI Modern & Fungsional",
                  desc: "Antarmuka yang dirancang rapi, intuitif, dan nyaman digunakan untuk kebutuhan bisnis digital."
                },
                {
                  icon: <Layers className="w-6 h-6 text-orange-400" />,
                  title: "Sistem Modular",
                  desc: "Struktur aplikasi yang fleksibel dan mudah dikembangkan sesuai pertumbuhan bisnismu."
                },
                {
                  icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
                  title: "Keamanan Terjamin",
                  desc: "Implementasi sistem dengan standar keamanan untuk menjaga data dan operasional tetap aman."
                },
                {
                  icon: <Command className="w-6 h-6 text-indigo-400" />,
                  title: "Kontrol Penuh Developer",
                  desc: "Kendali penuh dalam pengembangan dan deployment dengan workflow yang efisien dan terstruktur."
                }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group glass-dark p-8 rounded-3xl border border-white/5 hover:border-coffee-main/30 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="mb-6 w-12 h-12 glass rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-4">{feature.title}</h3>
                  <p className="text-coffee-beige/50 text-sm leading-relaxed font-outfit">
                    {feature.desc}
                  </p>
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-coffee-main opacity-0 group-hover:opacity-10 blur-[60px] transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Interactive Journey */}
        <section id="journey" className="py-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <SectionHeading 
                  subtitle="Alur Kerja" 
                  title="Dari ngopi ke solusi."
                />
                <div className="space-y-8 mt-12 relative">
                  <div className="absolute left-6 top-8 bottom-8 w-px bg-white/10" />
                  {[
                      { 
                        step: "01", 
                        title: "Ngobrol & Pahami Kebutuhan", 
                        desc: "Kami mulai dari memahami alur bisnismu—bukan langsung ngoding, tapi memastikan solusi yang dibuat benar-benar sesuai." 
                      },
                      { 
                        step: "02", 
                        title: "Rancang & Kembangkan Sistem", 
                        desc: "Solusi diracik dengan teknologi modern dan struktur yang rapi, agar mudah digunakan dan siap berkembang." 
                      },
                      { 
                        step: "03", 
                        title: "Deploy & Optimasi", 
                        desc: "Sistem dijalankan, diuji, dan terus disempurnakan agar performa tetap optimal seiring pertumbuhan bisnismu." 
                      }
                    ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 }}
                      className="flex gap-8 relative z-10"
                    >
                      <div className="w-12 h-12 rounded-full glass flex items-center justify-center font-display font-bold text-coffee-main shrink-0 border border-coffee-main/30 shadow-lg shadow-coffee-main/10">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                        <p className="text-coffee-beige/60 font-outfit">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="glass-dark aspect-square rounded-[32px] p-8 border border-white/[0.08] relative overflow-hidden flex items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 opacity-10"
                  >
                    <div className="absolute inset-0 border-[20px] border-dashed border-coffee-main rounded-full scale-110" />
                  </motion.div>
                  
                  <div className="relative z-10 text-center">
                    <motion.div 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="w-48 h-48 mx-auto bg-coffee-main/10 rounded-full blur-[60px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    />
                    <div className="relative">
                      <Coffee className="w-32 h-32 mx-auto text-coffee-main drop-shadow-2xl opacity-80" />
                      <SteamEffect />
                    </div>
                    <div className="mt-8 glass border border-coffee-main/30 p-4 rounded-2xl w-48 mx-auto">
                      <div className="text-[10px] uppercase tracking-widest text-coffee-main font-bold mb-1">Current Temp</div>
                      <div className="text-2xl font-bold font-display">92.4°C</div>
                      <div className="h-1 w-full bg-white/5 rounded-full mt-3 overflow-hidden">
                        <div className="h-full bg-coffee-main w-[85%]" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Visual Code Background */}
                <div className="absolute -right-20 -bottom-20 opacity-20 pointer-events-none">
                  <SnippetCard 
                    label="extraction.go"
                    code={`func Extract(rate float64) {\n  if rate > 0.85 {\n    return FlavorProfile.Gold\n  }\n  return FlavorProfile.Dull\n}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. UI Showcase (Parallax Effect) */}
        <section id="showcase" className="py-24 px-6 bg-[#09090A] overflow-hidden">
          <div className="max-w-7xl mx-auto">
             <SectionHeading 
              subtitle="The Interface" 
              title="A UI Formed in the Dark, Brewed in the Light"
            />
            
            <div className="relative h-[600px] mt-20 perspective-1000">
               {/* Main Dashboard Preview */}
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
                 whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 1 }}
                 className="absolute inset-0 glass p-1 rounded-3xl border-white/20 shadow-2xl overflow-hidden"
               >
                 <div className="w-full h-full bg-[#121214] rounded-[22px] p-6 lg:p-10 flex flex-col">
                   <div className="flex justify-between items-center mb-10">
                     <div className="flex gap-4 items-center">
                        <div className="w-10 h-10 bg-coffee-main rounded-lg" />
                        <div>
                          <p className="text-sm font-bold">KopiDev Dashboard</p>
                          <p className="text-[10px] opacity-40">System Core v2.4.0</p>
                        </div>
                     </div>
                     <div className="flex gap-2">
                        {[...Array(3)].map((_, i) => <div key={i} className="w-8 h-8 rounded-lg glass" />)}
                     </div>
                   </div>
                   
                   <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="glass-dark p-4 rounded-xl space-y-3">
                          <div className="w-8 h-1 bg-white/10 rounded-full" />
                          <div className="h-4 w-3/4 bg-white/5 rounded-md" />
                          <div className="h-3 w-1/2 bg-white/5 rounded-md" />
                        </div>
                      ))}
                   </div>
                   
                   <div className="flex-1 glass-dark rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-coffee-main/5" />
                      <div className="h-full w-full flex flex-col justify-end">
                         <div className="flex gap-2 items-end h-32">
                            {[...Array(12)].map((_, i) => (
                              <motion.div 
                                key={i}
                                initial={{ height: 10 }}
                                whileInView={{ height: `${20 + Math.random() * 80}%` }}
                                className="flex-1 bg-coffee-main/40 rounded-t-sm"
                              />
                            ))}
                         </div>
                      </div>
                   </div>
                 </div>
               </motion.div>

               {/* Overlaid Floating Elements */}
               <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-1/4 -left-10 lg:left-20 w-48 hidden sm:block shadow-2xl"
               >
                 <SnippetCard label="roast.rs" code={`pub struct Roast {\n  level: u8,\n  time: Duration,\n}`} />
               </motion.div>

               <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-1/4 -right-10 lg:right-20 w-64 hidden sm:block shadow-2xl"
               >
                  <div className="glass p-5 rounded-2xl border-white/20 bg-white/10 backdrop-blur-2xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-neon-cyan/20 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-neon-cyan" />
                      </div>
                      <p className="font-bold text-sm">Turbo Shot Activated</p>
                    </div>
                    <p className="text-xs opacity-60">Pressure stable at 9.4 bar. Flow rate optimized for fruity nodes.</p>
                  </div>
               </motion.div>
            </div>

            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center opacity-40 px-6">
               <div className="font-display font-medium tracking-widest text-xs">VITE.JS</div>
               <div className="font-display font-medium tracking-widest text-xs">TYPESCRIPT</div>
               <div className="font-display font-medium tracking-widest text-xs">RUST-WASM</div>
               <div className="font-display font-medium tracking-widest text-xs">POST-COFFEE</div>
            </div>
          </div>
        </section>

        {/* 5. Community Section (Chat-style) */}
        <section id="community" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                 <div className="glass-dark rounded-3xl border border-white/10 p-2 overflow-hidden shadow-2xl relative">
                    <div className="bg-[#0C0C0D] p-6 rounded-[22px] min-h-[400px] flex flex-col justify-between">
                       <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                          <MessageSquare className="w-5 h-5 text-coffee-main" />
                          <span className="font-bold">#general-brewing</span>
                          <span className="ml-auto flex items-center gap-1.5 px-2 py-0.5 glass rounded-full text-[10px] opacity-60">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> 1,240 Online
                          </span>
                       </div>
                       
                       <div className="space-y-6 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                          {[
                            { name: "CoffeeCat", msg: "Just implemented the new Yirgacheffe profile. The floral notes are sharp!", color: "bg-blue-400" },
                            { name: "BinaryBrewer", msg: "Any tips on reducing acidity in light roasts? I'm using the CLI tool.", color: "bg-purple-400" },
                            { name: "LatteLover99", msg: "Check out the new SDK docs. They updated the temperature control logic.", color: "bg-orange-400" }
                          ].map((chat, i) => (
                            <motion.div 
                              key={i} 
                              initial={{ opacity: 0, x: -10 }} 
                              whileInView={{ opacity: 1, x: 0 }}
                              className="flex gap-3"
                            >
                               <div className={`w-8 h-8 rounded-full ${chat.color} shrink-0`} />
                               <div>
                                  <div className="text-[10px] font-bold opacity-40 mb-1">{chat.name}</div>
                                  <div className="glass px-3 py-2 rounded-2xl rounded-tl-none text-xs text-coffee-beige/80">
                                    {chat.msg}
                                  </div>
                               </div>
                            </motion.div>
                          ))}
                       </div>
                       
                       <div className="mt-6 pt-4 border-t border-white/5">
                          <div className="glass px-4 py-3 rounded-xl flex items-center justify-between opacity-50">
                             <span className="text-xs">Type a message...</span>
                             <Zap className="w-4 h-4" />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
              
              <div className="order-1 lg:order-2">
                 <SectionHeading 
                  subtitle="The Social Layer"
                  title="Connect with the Decentralized Roaster Collective"
                />
                <p className="text-coffee-beige/60 text-center lg:text-left mb-8 font-outfit text-lg">
                  Join 50,000+ developers shipping caffeine-powered code. Share profiles, fork roasts, and find your next pair-brewing partner.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                   <div className="glass px-5 py-3 rounded-2xl flex items-center gap-2 group cursor-pointer hover:border-coffee-main/50 transition-colors">
                      <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="text-sm">Join Org</span>
                   </div>
                   <div className="glass px-5 py-3 rounded-2xl flex items-center gap-2 group cursor-pointer hover:border-blue-400/50 transition-colors">
                      <Twitter className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="text-sm">Follow Collective</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Strong CTA Section */}
        <section className="py-24 px-6 relative overflow-hidden">
           <div className="absolute inset-0 coffee-gradient opacity-40" />
           <div className="max-w-5xl mx-auto glass-dark rounded-[40px] border border-white/10 p-12 lg:p-20 text-center relative z-10 overflow-hidden group">
              <div className="absolute inset-0 bg-coffee-main/5 group-hover:scale-110 transition-transform duration-1000" />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                  <SectionHeading 
                    subtitle="Get Started" 
                    title="Stop Writing Middleware. Start Brewing Protocols."
                  />
                  <p className="text-coffee-beige/60 mb-10 max-w-xl mx-auto font-outfit text-lg">
                    The beta is live. Join the ecosystem and transform your desk from a workplace to an extraction lab.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                     <button className="px-12 py-5 bg-coffee-main rounded-lg font-bold text-white btn-shadow hover:brightness-110 active:scale-95 transition-all">
                        Create Your Identity
                     </button>
                     <button className="px-12 py-5 glass rounded-lg font-bold hover:bg-white/5 transition-all border border-white/[0.08]">
                        View Demo
                     </button>
                  </div>
                  <div className="mt-12 flex items-center justify-center gap-6 opacity-30">
                     <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span className="text-xs uppercase tracking-widest font-mono">50k+ Devs</span>
                     </div>
                     <div className="w-px h-4 bg-white/20" />
                     <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        <span className="text-xs uppercase tracking-widest font-mono">1.2M Brews</span>
                     </div>
                  </div>
              </motion.div>
           </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 relative z-10 overflow-hidden bg-coffee-dark">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-coffee-main rounded-lg flex items-center justify-center">
                <Coffee className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-display font-bold">KopiDev</span>
            </div>
            
            <div className="text-coffee-beige/30 text-xs font-mono">
               © 2026 KOPIDEV PROTOCOL. REFINING THE JAVA IN JAVASCRIPT.
            </div>
            
            <div className="flex gap-6 items-center">
               <Twitter className="w-5 h-5 opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
               <Github className="w-5 h-5 opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
               <Instagram className="w-5 h-5 opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
            </div>
         </div>
      </footer>
    </div>
  );
}

// Add these to make it compile with Lucide and Framer
const ShieldCheck = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
