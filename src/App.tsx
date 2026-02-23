/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Cpu, 
  Zap, 
  Binary, 
  Calculator, 
  Code2, 
  HelpCircle, 
  BarChart3,
  ChevronRight,
  Menu,
  X,
  BookOpen,
  Trophy,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import Markdown from 'react-markdown';
import { cn } from './lib/utils';
import { QUIZ_QUESTIONS, VLSI_ROADMAP, REQUIRED_SKILLS } from './constants';

// --- Types ---
type Page = 'home' | 'cmos' | 'mosfet' | 'digital' | 'rc' | 'verilog' | 'quiz' | 'progress';

interface ProgressState {
  completedPages: string[];
  quizScore: number | null;
}

// --- Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick,
  completed 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void,
  completed?: boolean
}) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
      active 
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
        : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
    )}
  >
    <Icon size={20} className={cn(active ? "text-white" : "group-hover:text-indigo-400")} />
    <span className="font-medium flex-1 text-left">{label}</span>
    {completed && !active && <CheckCircle2 size={16} className="text-emerald-500" />}
  </button>
);

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-8">
    <h2 className="text-3xl font-bold text-slate-100 tracking-tight">{title}</h2>
    {subtitle && <p className="text-slate-400 mt-2 text-lg">{subtitle}</p>}
    <div className="h-1 w-20 bg-indigo-500 mt-4 rounded-full" />
  </div>
);

const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("bg-slate-900/50 border border-slate-800 rounded-xl p-6 shadow-xl backdrop-blur-sm", className)}>
    {children}
  </div>
);

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem('vlsi_progress');
      return saved ? JSON.parse(saved) : { completedPages: [], quizScore: null };
    } catch {
      return { completedPages: [], quizScore: null };
    }
  });

  useEffect(() => {
    localStorage.setItem('vlsi_progress', JSON.stringify(progress));
  }, [progress]);

  const markPageComplete = (page: string) => {
    if (!progress.completedPages.includes(page)) {
      setProgress(prev => ({
        ...prev,
        completedPages: [...prev.completedPages, page]
      }));
    }
  };

  const renderContent = () => {
    switch (activePage) {
      case 'home': return <HomePage onComplete={() => markPageComplete('home')} />;
      case 'cmos': return <CMOSPage onComplete={() => markPageComplete('cmos')} />;
      case 'mosfet': return <MOSFETPage onComplete={() => markPageComplete('mosfet')} />;
      case 'digital': return <DigitalLogicPage onComplete={() => markPageComplete('digital')} />;
      case 'rc': return <RCDelayPage onComplete={() => markPageComplete('rc')} />;
      case 'verilog': return <VerilogPage onComplete={() => markPageComplete('verilog')} />;
      case 'quiz': return <QuizPage onComplete={(score) => {
        markPageComplete('quiz');
        setProgress(prev => ({ ...prev, quizScore: score }));
      }} />;
      case 'progress': return <ProgressTracker progress={progress} />;
      default: return <HomePage onComplete={() => markPageComplete('home')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Cpu className="text-indigo-500" />
          <span className="font-bold text-xl tracking-tight">VLSI Mastery</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-400">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <AnimatePresence mode="wait">
          {isSidebarOpen && (
            <motion.aside
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className={cn(
                "fixed lg:sticky top-0 h-screen w-72 bg-slate-900 border-r border-slate-800 z-40 overflow-y-auto transition-all duration-300",
                !isSidebarOpen && "lg:w-0 lg:opacity-0"
              )}
            >
              <div className="p-6">
                <div className="hidden lg:flex items-center gap-3 mb-10">
                  <div className="p-2 bg-indigo-600 rounded-lg">
                    <Cpu className="text-white" size={24} />
                  </div>
                  <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                    VLSI Mastery
                  </span>
                </div>

                <nav className="space-y-2">
                  <SidebarItem 
                    icon={Home} label="Home" active={activePage === 'home'} 
                    onClick={() => { setActivePage('home'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                    completed={progress.completedPages.includes('home')}
                  />
                  <SidebarItem 
                    icon={Zap} label="CMOS Basics" active={activePage === 'cmos'} 
                    onClick={() => { setActivePage('cmos'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                    completed={progress.completedPages.includes('cmos')}
                  />
                  <SidebarItem 
                    icon={Cpu} label="MOSFET Fundamentals" active={activePage === 'mosfet'} 
                    onClick={() => { setActivePage('mosfet'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                    completed={progress.completedPages.includes('mosfet')}
                  />
                  <SidebarItem 
                    icon={Binary} label="Digital Logic" active={activePage === 'digital'} 
                    onClick={() => { setActivePage('digital'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                    completed={progress.completedPages.includes('digital')}
                  />
                  <SidebarItem 
                    icon={Calculator} label="RC Delay Calculator" active={activePage === 'rc'} 
                    onClick={() => { setActivePage('rc'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                    completed={progress.completedPages.includes('rc')}
                  />
                  <SidebarItem 
                    icon={Code2} label="Verilog Basics" active={activePage === 'verilog'} 
                    onClick={() => { setActivePage('verilog'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                    completed={progress.completedPages.includes('verilog')}
                  />
                  <div className="pt-4 mt-4 border-t border-slate-800">
                    <SidebarItem 
                      icon={HelpCircle} label="Quiz Section" active={activePage === 'quiz'} 
                      onClick={() => { setActivePage('quiz'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                      completed={progress.completedPages.includes('quiz')}
                    />
                    <SidebarItem 
                      icon={BarChart3} label="Progress Tracker" active={activePage === 'progress'} 
                      onClick={() => { setActivePage('progress'); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                    />
                  </div>
                </nav>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-5xl mx-auto p-6 lg:p-12 pb-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer */}
          <footer className="border-t border-slate-800 p-8 mt-auto">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
              <p>Built by Chandhu | VLSI & Semiconductor Enthusiast</p>
              <p>© {new Date().getFullYear()} VLSI Mastery Platform</p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

// --- Page Components ---

function HomePage({ onComplete }: { onComplete: () => void }) {
  useEffect(() => { onComplete(); }, []);

  return (
    <div className="space-y-12">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-8 md:p-16 text-white shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
          >
            VLSI Mastery – Beginner to Advanced
          </motion.h1>
          <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
            Embark on a journey to master the world of Very Large Scale Integration. 
            From transistors to complex system-on-chips.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg">
              Start Learning
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Cpu size={400} className="rotate-12 translate-x-1/4 -translate-y-1/4" />
        </div>
      </div>

      <section>
        <SectionHeader title="What is VLSI?" subtitle="Very Large Scale Integration" />
        <Card>
          <p className="text-slate-300 leading-relaxed text-lg">
            VLSI is the process of creating an integrated circuit (IC) by combining thousands of transistors into a single chip. 
            It began in the 1970s when complex semiconductor and communication technologies were being developed. 
            Today, VLSI chips are everywhere—from your smartphone to your car's engine control unit.
          </p>
        </Card>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        <section>
          <SectionHeader title="Career Roadmap" />
          <div className="space-y-4">
            {VLSI_ROADMAP.map((step, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-indigo-400 font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    {i + 1}
                  </div>
                  {i < VLSI_ROADMAP.length - 1 && <div className="w-px h-full bg-slate-800" />}
                </div>
                <div className="pb-6">
                  <h4 className="font-bold text-slate-100 mb-1">{step.title}</h4>
                  <p className="text-slate-400 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="Required Skills" />
          <div className="grid grid-cols-1 gap-3">
            {REQUIRED_SKILLS.map((skill, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-indigo-500/50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-slate-200 font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function CMOSPage({ onComplete }: { onComplete: () => void }) {
  useEffect(() => { onComplete(); }, []);

  return (
    <div className="space-y-8">
      <SectionHeader title="CMOS Basics" subtitle="Complementary Metal-Oxide-Semiconductor" />
      <Card>
        <div className="prose prose-invert max-w-none">
          <Markdown>{`
### Introduction to CMOS
CMOS technology is the dominant technology for manufacturing integrated circuits. It uses both **N-type (NMOS)** and **P-type (PMOS)** transistors to create logic gates.

#### Key Features:
- **Low Static Power:** CMOS circuits dissipate almost no power when they are not switching.
- **High Noise Margin:** Excellent immunity to electrical noise.
- **Full Rail-to-Rail Swing:** The output voltage can go all the way from Ground (0V) to VDD.

#### The CMOS Inverter
The simplest CMOS circuit is the inverter. It consists of a PMOS transistor connected to VDD (pull-up) and an NMOS transistor connected to Ground (pull-down).
- When Input = 0: PMOS is ON, NMOS is OFF → Output = VDD (1)
- When Input = 1: PMOS is OFF, NMOS is ON → Output = GND (0)
          `}</Markdown>
        </div>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-indigo-900/20 border-indigo-500/30">
          <h4 className="text-indigo-400 font-bold mb-2 flex items-center gap-2">
            <Zap size={18} /> NMOS Transistor
          </h4>
          <p className="text-sm text-slate-300">
            Passes a "strong 0" but a "weak 1". It is turned ON when the gate voltage is High.
          </p>
        </Card>
        <Card className="bg-violet-900/20 border-violet-500/30">
          <h4 className="text-violet-400 font-bold mb-2 flex items-center gap-2">
            <Zap size={18} /> PMOS Transistor
          </h4>
          <p className="text-sm text-slate-300">
            Passes a "strong 1" but a "weak 0". It is turned ON when the gate voltage is Low.
          </p>
        </Card>
      </div>
    </div>
  );
}

function MOSFETPage({ onComplete }: { onComplete: () => void }) {
  const [params, setParams] = useState({
    mu: 350, // Mobility cm^2/V-s
    cox: 10, // Oxide capacitance fF/um^2
    wl: 2,   // W/L ratio
    vgs: 1.8,
    vt: 0.7,
    vds: 1.8
  });

  useEffect(() => { onComplete(); }, []);

  const calculateId = (vgs: number, vds: number) => {
    const { mu, cox, wl, vt } = params;
    const kn = mu * (cox * 1e-15) * wl; // Kn in Amps/V^2
    
    if (vgs < vt) return 0; // Cutoff
    
    if (vds < vgs - vt) {
      // Linear region
      return kn * ((vgs - vt) * vds - (vds * vds) / 2);
    } else {
      // Saturation region
      return (kn / 2) * Math.pow(vgs - vt, 2);
    }
  };

  const idValue = calculateId(params.vgs, params.vds);

  const chartData = Array.from({ length: 20 }, (_, i) => {
    const vgs = i * 0.15;
    return {
      vgs: vgs.toFixed(2),
      id: (calculateId(vgs, 1.8) * 1e6).toFixed(2) // Convert to uA
    };
  });

  return (
    <div className="space-y-8">
      <SectionHeader title="MOSFET Fundamentals" subtitle="Metal-Oxide-Semiconductor Field-Effect Transistor" />
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <h3 className="text-xl font-bold mb-4 text-indigo-400">Working Principle</h3>
            <p className="text-slate-300 leading-relaxed">
              A MOSFET works by varying the width of a channel along which charge carriers flow. 
              The gate voltage (Vgs) controls the conductivity of the device. 
              When Vgs exceeds the threshold voltage (Vt), an inversion layer is formed, allowing current to flow from Drain to Source.
            </p>
            <div className="mt-6 p-4 bg-slate-950 rounded-lg border border-slate-800 font-mono text-sm">
              <p className="text-emerald-400 mb-2">Drain Current Equation (Saturation):</p>
              <p className="text-slate-200">Id = ½ · μ · Cox · (W/L) · (Vgs - Vt)²</p>
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-bold mb-6">Interactive Calculator</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Mobility (μ)</label>
                <input 
                  type="number" value={params.mu} 
                  onChange={e => setParams({...params, mu: Number(e.target.value)})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Cox (fF/μm²)</label>
                <input 
                  type="number" value={params.cox} 
                  onChange={e => setParams({...params, cox: Number(e.target.value)})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">W/L Ratio</label>
                <input 
                  type="number" value={params.wl} 
                  onChange={e => setParams({...params, wl: Number(e.target.value)})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Vt (V)</label>
                <input 
                  type="number" step="0.1" value={params.vt} 
                  onChange={e => setParams({...params, vt: Number(e.target.value)})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Vgs (V): {params.vgs}V</label>
                <input 
                  type="range" min="0" max="3.3" step="0.1" value={params.vgs} 
                  onChange={e => setParams({...params, vgs: Number(e.target.value)})}
                  className="w-full accent-indigo-500"
                />
              </div>
            </div>

            <div className="mt-8 p-6 bg-indigo-600 rounded-xl text-center shadow-lg shadow-indigo-500/20">
              <p className="text-indigo-100 text-sm uppercase font-bold tracking-wider mb-1">Calculated Drain Current (Id)</p>
              <p className="text-4xl font-black text-white">{(idValue * 1e6).toFixed(3)} μA</p>
            </div>
          </Card>
        </div>

        <Card className="flex flex-col">
          <h3 className="text-xl font-bold mb-6">Id vs Vgs Characteristic</h3>
          <div className="flex-1 min-h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis 
                  dataKey="vgs" 
                  label={{ value: 'Vgs (V)', position: 'insideBottom', offset: -5 }} 
                  stroke="#64748b"
                />
                <YAxis 
                  label={{ value: 'Id (μA)', angle: -90, position: 'insideLeft' }} 
                  stroke="#64748b"
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }}
                  itemStyle={{ color: '#818cf8' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="id" 
                  stroke="#6366f1" 
                  strokeWidth={3} 
                  dot={false}
                  animationDuration={500}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-slate-500 text-sm mt-4">
            Note: The curve shows the quadratic relationship in saturation region after Vgs {'>'} Vt.
          </p>
        </Card>
      </div>
    </div>
  );
}

function DigitalLogicPage({ onComplete }: { onComplete: () => void }) {
  useEffect(() => { onComplete(); }, []);

  return (
    <div className="space-y-8">
      <SectionHeader title="Digital Logic" subtitle="Propagation Delay & Timing" />
      <Card>
        <div className="prose prose-invert max-w-none">
          <Markdown>{`
### Propagation Delay (tp)
In digital circuits, propagation delay is the time it takes for a change in the input to result in a change in the output. It is a critical factor in determining the maximum clock frequency of a chip.

#### Key Concepts:
- **tpLH:** Time delay for output to change from Low to High.
- **tpHL:** Time delay for output to change from High to Low.
- **Average Delay:** $tp = (tpLH + tpHL) / 2$

#### Why does delay happen?
Delay is primarily caused by the time required to charge and discharge the parasitic capacitances (C) through the resistance (R) of the transistors and interconnects.
          `}</Markdown>
        </div>
      </Card>
      
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap size={24} />
          </div>
          <h4 className="font-bold mb-2">Power-Delay Product</h4>
          <p className="text-xs text-slate-400">The energy consumed per switching event.</p>
        </Card>
        <Card className="text-center">
          <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 size={24} />
          </div>
          <h4 className="font-bold mb-2">Fan-Out</h4>
          <p className="text-xs text-slate-400">The number of gate inputs that a single output can drive.</p>
        </Card>
        <Card className="text-center">
          <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Binary size={24} />
          </div>
          <h4 className="font-bold mb-2">Static Timing</h4>
          <p className="text-xs text-slate-400">Analyzing timing without simulation using STA tools.</p>
        </Card>
      </div>
    </div>
  );
}

function RCDelayPage({ onComplete }: { onComplete: () => void }) {
  const [r, setR] = useState(1000);
  const [c, setC] = useState(10);

  useEffect(() => { onComplete(); }, []);

  const delay = 0.69 * r * (c * 1e-15); // 0.69 * R * C (in seconds)

  return (
    <div className="space-y-8">
      <SectionHeader title="RC Delay Calculator" subtitle="Estimate Interconnect & Gate Delay" />
      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2">Resistance (Ω)</label>
                <input 
                  type="number" value={r} 
                  onChange={e => setR(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2">Capacitance (fF)</label>
                <input 
                  type="number" value={c} 
                  onChange={e => setC(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center items-center p-6 bg-slate-950 rounded-2xl border border-slate-800">
              <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-2">Propagation Delay (tp)</p>
              <p className="text-4xl font-black text-indigo-400">{(delay * 1e12).toFixed(2)} ps</p>
              <p className="text-slate-600 text-[10px] mt-4 italic">Formula: 0.69 × R × C</p>
            </div>
          </div>
          
          <div className="p-4 bg-indigo-900/10 border border-indigo-500/20 rounded-xl">
            <p className="text-indigo-300 text-sm">
              <strong>Tip:</strong> In modern sub-micron VLSI, interconnect delay often dominates gate delay. 
              Reducing wire length and using low-k dielectrics are key strategies to minimize RC delay.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function VerilogPage({ onComplete }: { onComplete: () => void }) {
  useEffect(() => { onComplete(); }, []);

  return (
    <div className="space-y-8">
      <SectionHeader title="Verilog Basics" subtitle="Hardware Description Language" />
      <Card>
        <div className="prose prose-invert max-w-none">
          <Markdown>{`
### What is Verilog?
Verilog is a Hardware Description Language (HDL) used to model electronic systems. It is most commonly used in the design and verification of digital circuits at the Register-Transfer Level (RTL).

#### Basic Structure:
A Verilog design is organized into **modules**. Each module has inputs, outputs, and internal logic.

\`\`\`verilog
module and_gate (
    input a,
    input b,
    output y
);
    assign y = a & b;
endmodule
\`\`\`

#### Key Concepts:
- **Continuous Assignment:** Used for combinational logic (\`assign\`).
- **Procedural Blocks:** Used for sequential logic (\`always @(posedge clk)\`).
- **Testbench:** A separate Verilog module used to simulate and verify the design.
          `}</Markdown>
        </div>
      </Card>
    </div>
  );
}

function QuizPage({ onComplete }: { onComplete: (score: number) => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleNext = () => {
    let newScore = score;
    if (selectedOption === QUIZ_QUESTIONS[currentQuestion].correctAnswer) {
      newScore = score + 1;
      setScore(newScore);
    }
    
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      setShowResult(true);
      onComplete(newScore);
    }
  };

  if (showResult) {
    const finalScore = score;
    const percentage = (finalScore / QUIZ_QUESTIONS.length) * 100;
    
    return (
      <div className="max-w-xl mx-auto text-center py-12">
        <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-500/40">
          <Trophy size={48} className="text-white" />
        </div>
        <h2 className="text-4xl font-bold mb-4">Quiz Completed!</h2>
        <p className="text-slate-400 text-xl mb-8">You scored {finalScore} out of {QUIZ_QUESTIONS.length}</p>
        
        <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden mb-12">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            className="h-full bg-indigo-500"
          />
        </div>

        <button 
          onClick={() => {
            setCurrentQuestion(0);
            setScore(0);
            setShowResult(false);
            setSelectedOption(null);
          }}
          className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-500 transition-all shadow-lg"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  const question = QUIZ_QUESTIONS[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto">
      <SectionHeader title="VLSI Quiz" subtitle={`Question ${currentQuestion + 1} of ${QUIZ_QUESTIONS.length}`} />
      
      <Card className="mb-8">
        <h3 className="text-xl font-bold mb-8 text-slate-100 leading-relaxed">
          {question.question}
        </h3>
        <div className="space-y-3">
          {question.options.map((option, i) => (
            <button
              key={i}
              onClick={() => setSelectedOption(i)}
              className={cn(
                "w-full text-left p-4 rounded-xl border transition-all duration-200",
                selectedOption === i 
                  ? "bg-indigo-600 border-indigo-400 text-white shadow-lg" 
                  : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold",
                  selectedOption === i ? "bg-white text-indigo-600 border-white" : "border-slate-700 text-slate-500"
                )}>
                  {String.fromCharCode(65 + i)}
                </div>
                {option}
              </div>
            </button>
          ))}
        </div>
      </Card>

      <div className="flex justify-between items-center">
        <div className="text-slate-500 font-medium">
          Progress: {Math.round(((currentQuestion) / QUIZ_QUESTIONS.length) * 100)}%
        </div>
        <button
          disabled={selectedOption === null}
          onClick={handleNext}
          className={cn(
            "flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all",
            selectedOption === null 
              ? "bg-slate-800 text-slate-600 cursor-not-allowed" 
              : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/30"
          )}
        >
          {currentQuestion === QUIZ_QUESTIONS.length - 1 ? 'Finish' : 'Next Question'}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

function ProgressTracker({ progress }: { progress: ProgressState }) {
  const totalPages = 7; // home, cmos, mosfet, digital, rc, verilog, quiz
  const completedCount = progress.completedPages.length;
  const percentage = Math.round((completedCount / totalPages) * 100);

  return (
    <div className="space-y-12">
      <SectionHeader title="Your Progress" subtitle="Track your learning journey" />
      
      <div className="grid md:grid-cols-3 gap-8">
        <Card className="md:col-span-2">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="text-4xl font-black text-white">{percentage}%</h3>
              <p className="text-slate-400">Overall Completion</p>
            </div>
            <div className="text-right">
              <p className="text-indigo-400 font-bold">{completedCount} / {totalPages}</p>
              <p className="text-slate-500 text-xs">Modules Finished</p>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              className="h-full bg-gradient-to-r from-indigo-600 to-violet-500"
            />
          </div>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center mb-4">
            <Trophy size={32} />
          </div>
          <h4 className="font-bold text-slate-100">Quiz Score</h4>
          <p className="text-3xl font-black text-white mt-1">
            {progress.quizScore !== null ? `${progress.quizScore} / 5` : 'N/A'}
          </p>
          <p className="text-slate-500 text-xs mt-2">Best Attempt</p>
        </Card>
      </div>

      <section>
        <h3 className="text-xl font-bold mb-6 text-slate-100">Module Status</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: 'home', label: 'Home & Roadmap' },
            { id: 'cmos', label: 'CMOS Basics' },
            { id: 'mosfet', label: 'MOSFET Fundamentals' },
            { id: 'digital', label: 'Digital Logic' },
            { id: 'rc', label: 'RC Delay Calculator' },
            { id: 'verilog', label: 'Verilog Basics' },
            { id: 'quiz', label: 'VLSI Quiz' },
          ].map((module) => (
            <div 
              key={module.id}
              className={cn(
                "p-4 rounded-xl border flex items-center justify-between transition-all",
                progress.completedPages.includes(module.id)
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-slate-900/50 border-slate-800 text-slate-500"
              )}
            >
              <span className="font-medium">{module.label}</span>
              {progress.completedPages.includes(module.id) ? (
                <CheckCircle2 size={20} />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-slate-800" />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
