import NeuralGrid from "@/components/NeuralGrid";
import { Network, ShieldAlert, Cpu } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-brand-dark pt-20">
      
      {/* Hero Section */}
      <section className="relative w-full pt-32 pb-40 px-6 flex flex-col items-center text-center overflow-hidden border-b border-white/5">
        <NeuralGrid />
        
        <div className="relative z-10 max-w-5xl flex flex-col items-center">
          <div className="inline-block px-4 py-1.5 rounded-full border border-brand-ice/20 bg-brand-ice/5 backdrop-blur text-xs font-mono text-brand-ice mb-12 tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.15)]">
            A 36 Group Product
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight leading-tight mb-8">
            The Agent-Native<br />
            <span className="text-brand-ice">Operating System.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl leading-relaxed mb-12 font-light">
            Legacy PAMs are built for humans clicking buttons. Trustplay is a secure kernel built for autonomous AI workers. Stop managing databases and start orchestrating intelligence.
          </p>

          <div className="flex gap-6">
            <a href="mailto:sales@trustplay.tech" className="px-8 py-4 rounded bg-brand-ice text-brand-dark font-bold hover:bg-white transition flex items-center gap-2 shadow-[0_0_30px_rgba(56,189,248,0.3)]">
              Book Technical Demo
            </a>
            <a href="#kernel" className="px-8 py-4 rounded border border-slate-700 bg-slate-800/50 text-white font-medium hover:bg-slate-800 transition backdrop-blur">
              Read the Whitepaper
            </a>
          </div>
        </div>
      </section>

      {/* Kernel Section */}
      <section id="kernel" className="py-32 w-full max-w-7xl mx-auto px-6 border-b border-slate-800/50">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="h-12 w-12 mb-8 rounded-xl bg-brand-ice/10 border border-brand-ice/20 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.1)]">
              <Network className="w-6 h-6 text-brand-ice" strokeWidth={1.5} />
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">Cryptographic Blast Radius</h2>
            <p className="text-lg text-slate-400 leading-relaxed mb-8">
              We ripped out the 32-bit ceiling. Our infinite, string-based JWT claims architecture means agents are cryptographically locked to exact operational boundaries. 
              <br/><br/>
              API controllers are gated directly against JWT scopes. Agents cannot exceed their cryptographic mandate. Even if compromised, the blast radius is mathematically contained by the OS Kernel.
            </p>
          </div>
          <div className="relative h-[500px] rounded-3xl overflow-hidden border border-slate-800 shadow-[0_0_50px_rgba(56,189,248,0.1)]">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 to-brand-ice/20 z-10 pointer-events-none mix-blend-overlay"></div>
            <Image 
              src="/images/trustplay-ui.jpg" 
              alt="Trustplay Isometric Dashboard" 
              fill 
              className="object-cover opacity-90 transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Escrow Section */}
      <section id="compliance" className="py-32 w-full bg-slate-950 px-6">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-bold text-white mb-6">Human-in-the-Loop Confidence Escrow</h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            AI hallucinations are a regulatory liability. Trustplay introduces the Confidence Escrow: agents stage actions, but math enforces boundaries.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl hover:border-brand-ice/30 transition-colors">
             <div className="h-10 w-10 mb-6 rounded-lg bg-brand-ice/10 flex items-center justify-center">
               <Cpu className="w-5 h-5 text-brand-ice" />
             </div>
             <h3 className="text-xl font-bold text-white mb-3">Agentic Memory</h3>
             <p className="text-slate-400 text-sm leading-relaxed">
               Zero-hallucination semantic routing. Agents query the Event Bus and deliberately select the specific historical context payloads required to make precise fraud, KYC, or bonus abuse decisions.
             </p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl hover:border-brand-gold/30 transition-colors">
             <div className="h-10 w-10 mb-6 rounded-lg bg-brand-gold/10 flex items-center justify-center">
               <ShieldAlert className="w-5 h-5 text-brand-gold" />
             </div>
             <h3 className="text-xl font-bold text-white mb-3">Confidence Scores</h3>
             <p className="text-slate-400 text-sm leading-relaxed">
               If a Fraud Agent wants to lock a player but has an 82% confidence score (below the 95% threshold), the action is physically blocked by the DB and routed to the Human Review Queue.
             </p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl hover:border-brand-ice/30 transition-colors">
             <div className="h-10 w-10 mb-6 rounded-lg bg-brand-ice/10 flex items-center justify-center">
               <Network className="w-5 h-5 text-brand-ice" />
             </div>
             <h3 className="text-xl font-bold text-white mb-3">Circuit Breakers</h3>
             <p className="text-slate-400 text-sm leading-relaxed">
               Trustplay OS overlays agent actions with hard-coded velocity limits. An AI can manage the treasury, but it cannot override the physical physics of your casino. Total automation, zero catastrophic risk.
             </p>
          </div>
        </div>
      </section>

    </div>
  );
}
