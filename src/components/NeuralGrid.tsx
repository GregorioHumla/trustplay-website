"use client";
import { motion } from "framer-motion";

import Image from "next/image";

export default function NeuralGrid() {
  const scopes = [
    '["withdrawal:manage"]',
    '["treasury:audit"]',
    '["user:suspend"]',
    '["risk:evaluate"]',
    '["cms:publish"]'
  ];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-50 pointer-events-none">
      <div className="absolute inset-0 z-0 mix-blend-screen opacity-30">
        <Image 
          src="/images/neural-grid.jpg" 
          alt="Neural Grid Event Bus" 
          fill 
          className="object-cover" 
          priority
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-10"></div>
      {scopes.map((scope, i) => (
        <motion.div
          key={i}
          initial={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, opacity: 0 }}
          animate={{ 
            top: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
            left: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
            opacity: [0, 1, 0] 
          }}
          transition={{ duration: 15 + Math.random() * 10, repeat: Infinity, ease: "linear" }}
          className="absolute text-brand-ice font-mono text-xs border border-brand-ice/40 bg-brand-dark/90 px-2 py-1 rounded shadow-[0_0_10px_rgba(56,189,248,0.2)]"
        >
          {scope}
        </motion.div>
      ))}
    </div>
  );
}
