import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: '--font-mono' });

export const metadata: Metadata = {
  title: "Trustplay.tech | The Agent-Native iGaming OS",
  description: "Stop managing databases and start orchestrating intelligence. The B2B operating system for high-yield crypto and fiat casinos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${mono.variable} font-sans bg-brand-dark text-slate-300 antialiased min-h-screen flex flex-col selection:bg-brand-ice/30 selection:text-brand-ice`}>
        {/* Header */}
        <header className="fixed w-full z-50 border-b border-white/5 bg-brand-dark/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <a href="/" className="text-white font-bold tracking-tight text-2xl">Trustplay</a>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="#kernel" className="text-slate-400 hover:text-white transition">The Kernel</a>
              <a href="#agents" className="text-slate-400 hover:text-white transition">Micro-Agents</a>
              <a href="#compliance" className="text-slate-400 hover:text-white transition">Escrow Compliance</a>
            </nav>
            <div className="hidden md:block">
              <a href="mailto:sales@trustplay.tech" className="text-xs font-mono border border-brand-ice/30 px-4 py-2 rounded bg-brand-ice/10 text-brand-ice hover:bg-brand-ice hover:text-brand-dark transition font-semibold">Book Technical Demo</a>
            </div>
          </div>
        </header>

        <main className="flex-grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/5 bg-brand-dark pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                <div className="md:col-span-1">
                    <a href="/" className="text-white font-bold tracking-tight text-2xl block mb-4">Trustplay</a>
                    <p className="text-sm text-slate-500 leading-relaxed mb-6">
                        The world's first agent-native operating system for real-money gaming. Engineered by 36 Group.
                    </p>
                </div>
                
                <div>
                    <h3 className="text-white font-semibold mb-4">Platform</h3>
                    <ul className="space-y-3 text-sm text-slate-500">
                        <li><a href="#kernel" className="hover:text-white transition">OS Architecture</a></li>
                        <li><a href="#agents" className="hover:text-white transition">Agent Ecosystem</a></li>
                        <li><a href="#compliance" className="hover:text-white transition">Security & Compliance</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Connect</h3>
                    <ul className="space-y-3 text-sm text-slate-500">
                        <li><a href="mailto:sales@trustplay.tech" className="hover:text-white transition">sales@trustplay.tech</a></li>
                    </ul>
                </div>
            </div>
            
            <div className="max-w-7xl mx-auto px-6 border-t border-slate-800/50 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-600">
                <p>&copy; {new Date().getFullYear()} Trustplay is a product of 36 Group AB (publ).</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-slate-400 transition">Privacy Policy</a>
                    <a href="#" className="hover:text-slate-400 transition">Terms of Service</a>
                </div>
            </div>
        </footer>
      </body>
    </html>
  );
}
