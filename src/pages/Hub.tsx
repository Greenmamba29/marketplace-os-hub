import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Zap, Database, TrendingUp, BarChart3, Globe, Code, Layers, FileCode } from 'lucide-react';
import { marketplaces } from '../data/marketplaces';
import { MarketplaceCard } from '../components/MarketplaceCard';
import { RevenueChart } from '../components/RevenueChart';
import { LiveTicker } from '../components/LiveTicker';
import { MarketplaceGlobe } from '../components/MarketplaceGlobe';

const AnimatedCounter = ({ end, suffix = '', duration = 2 }: { end: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const endValue = end;
    if (start === endValue) return;

    let timer = setInterval(() => {
      start += Math.ceil(endValue / (duration * 60));
      if (start >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count.toLocaleString(undefined, { maximumFractionDigits: suffix === 'M' && end < 200 ? 1 : 0 })}{suffix}</span>;
};

const PortfolioSection = ({ title, tier, items }: { title: string; tier: number; items: typeof marketplaces }) => (
  <div className="mb-20">
    <div className="flex items-center gap-4 mb-8">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
        tier === 1 ? 'bg-teal-500/10 text-teal-400' :
        tier === 2 ? 'bg-blue-500/10 text-blue-400' :
        'bg-slate-500/10 text-slate-400'
      }`}>
        <Layers className="w-5 h-5" />
      </div>
      <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">{title}</h2>
      <div className="h-0.5 flex-1 bg-gradient-to-r from-surface-200/50 to-transparent" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((m) => (
        <MarketplaceCard key={m.id} marketplace={m} />
      ))}
    </div>
  </div>
);


export const Hub: React.FC = () => {
  const directoryRef = useRef<HTMLElement | null>(null);
  const scrollToDirectory = () => {
    directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const tier1 = marketplaces.filter(m => m.tier === 1);
  const tier2 = marketplaces.filter(m => m.tier === 2);
  const tier3 = marketplaces.filter(m => m.tier === 3);

  const totalGMV = marketplaces.reduce((acc, m) => acc + m.gmvY3, 0);
  const totalRev = marketplaces.reduce((acc, m) => acc + m.revenueY3, 0).toFixed(1);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary selection:text-white">
      {/* Top Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-surface-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Database className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-black text-2xl tracking-tighter text-white">MARKETPLACE OS</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/20 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              20 B2B VERTICALS
            </span>
            <a 
              href="https://github.com" 
              className="text-surface-400 hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-6 h-6" />
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="relative px-6 mb-20">
          <div className="max-w-7xl mx-auto text-center">
            {/* Animated Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-8 leading-none tracking-tighter">
                THE B2B <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
                  MARKETPLACE
                </span> PORTFOLIO
              </h1>
              <p className="text-xl md:text-2xl text-surface-400 max-w-3xl mx-auto mb-16 leading-relaxed">
                20 vertical-specific managed marketplaces. <span className="text-white font-bold">${totalGMV}M GMV</span>. <span className="text-white font-bold">${totalRev}M Revenue</span>. Year 3. Powered by Marketplace OS infrastructure.
              </p>
            </motion.div>

            <MarketplaceGlobe onDirectoryClick={scrollToDirectory} />

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto py-12 border-y border-surface-200/50">
              <div className="text-center">
                <div className="text-surface-400 text-xs font-bold uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-accent-success" />
                  Portfolio GMV
                </div>
                <div className="text-3xl md:text-4xl font-display font-black text-white">
                  $<AnimatedCounter end={totalGMV} suffix="M" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-surface-400 text-xs font-bold uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  Marketplaces
                </div>
                <div className="text-3xl md:text-4xl font-display font-black text-white">
                  <AnimatedCounter end={20} />
                </div>
              </div>
              <div className="text-center">
                <div className="text-surface-400 text-xs font-bold uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
                  <BarChart3 className="w-3.5 h-3.5 text-primary" />
                  Total Revenue
                </div>
                <div className="text-3xl md:text-4xl font-display font-black text-white">
                  $<AnimatedCounter end={Number(totalRev)} suffix="M" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-surface-400 text-xs font-bold uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
                  <FileCode className="w-3.5 h-3.5 text-teal-400" />
                  Source Files
                </div>
                <div className="text-3xl md:text-4xl font-display font-black text-white">
                  <AnimatedCounter end={689} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Ticker */}
        <section className="mb-24">
          <LiveTicker />
        </section>

        {/* Portfolio Grid */}
        <section ref={directoryRef} className="px-6 mb-32">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-black text-white mb-4">THE PORTFOLIO</h2>
              <p className="text-surface-400 max-w-2xl mx-auto">
                Categorized by performance tier and vertical dominance. Each built on a production-ready tech stack.
              </p>
            </div>
            
            <PortfolioSection title="Tier 1: High Growth" tier={1} items={tier1} />
            <PortfolioSection title="Tier 2: Established" tier={2} items={tier2} />
            <PortfolioSection title="Tier 3: Emerging" tier={3} items={tier3} />
          </div>
        </section>

        {/* Charts Section */}
        <section className="px-6 mb-32 py-24 bg-surface-50/30 border-y border-surface-200/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-black text-white mb-4 uppercase">Performance Metrics</h2>
              <p className="text-surface-400 max-w-2xl mx-auto">
                Revenue projections and GMV tracking across the entire Marketplace OS ecosystem.
              </p>
            </div>
            
            <RevenueChart />
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="px-6 mb-32">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-black text-white mb-4 uppercase">Infrastructure Stack</h2>
              <p className="text-surface-400 max-w-2xl mx-auto">
                A shared, enterprise-grade architecture that powers all 20 marketplaces.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {[
                { name: 'React', icon: Code, color: 'text-blue-400' },
                { name: 'FastAPI', icon: Zap, color: 'text-teal-400' },
                { name: 'Baserow', icon: Layers, color: 'text-primary' },
                { name: 'PostgreSQL', icon: Database, color: 'text-blue-600' },
                { name: 'Redis', icon: Zap, color: 'text-red-500' },
                { name: 'n8n', icon: Layers, color: 'text-orange-500' },
                { name: 'Meilisearch', icon: Code, color: 'text-pink-500' }
              ].map((tech) => (
                <div key={tech.name} className="p-6 bg-surface-50 border border-surface-200 rounded-2xl flex flex-col items-center gap-3 group hover:border-primary/50 transition-all">
                  <tech.icon className={`w-8 h-8 ${tech.color} transition-transform group-hover:scale-110`} />
                  <span className="text-xs font-bold uppercase tracking-wider text-surface-400 group-hover:text-white transition-colors">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-50 border-t border-surface-200/50 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-surface-100 rounded-xl flex items-center justify-center">
                <Database className="w-6 h-6 text-primary" />
              </div>
              <span className="font-display font-black text-2xl tracking-tighter text-white">MARKETPLACE OS</span>
            </div>
            <div className="flex gap-8 text-sm font-bold uppercase tracking-widest text-surface-400">
              <span className="text-white">20 Marketplaces</span>
              <span>$680M GMV Portfolio</span>
              <span>Year 3 Projections</span>
            </div>
          </div>
          <div className="pt-12 border-t border-surface-200/20 text-center">
            <p className="text-surface-400 text-xs">
              Marketplace OS © 2026 | Developed by Accio Team | Built for Scalable B2B Commerce
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
