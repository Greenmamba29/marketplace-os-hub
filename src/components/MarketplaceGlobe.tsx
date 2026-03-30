import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownCircle, ExternalLink, PauseCircle, PlayCircle } from 'lucide-react';
import { marketplaces } from '../data/marketplaces';

interface MarketplaceGlobeProps {
  onDirectoryClick?: () => void;
}

export const MarketplaceGlobe: React.FC<MarketplaceGlobeProps> = ({ onDirectoryClick }) => {
  const [isPaused, setIsPaused] = useState(false);

  const nodes = useMemo(
    () => marketplaces.map((marketplace, index) => ({ marketplace, index })),
    []
  );

  return (
    <div className="relative mx-auto mt-12 mb-14 w-full max-w-5xl rounded-3xl border border-surface-200/60 bg-surface-50/40 p-6 md:p-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(13,148,136,0.25),transparent_45%)] pointer-events-none" />
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-surface-400 font-bold">Live Marketplace Network</p>
            <h3 className="text-2xl md:text-3xl font-display font-black text-white">3D Globe Directory</h3>
            <p className="text-surface-300 text-sm mt-1">All marketplaces rotate around the globe until you pause or open the full directory.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-surface-200 bg-surface-100 px-4 py-2 text-sm font-semibold text-white hover:bg-surface-200 transition-colors"
            >
              {isPaused ? <PlayCircle className="w-4 h-4" /> : <PauseCircle className="w-4 h-4" />}
              {isPaused ? 'Resume Rotation' : 'Pause Rotation'}
            </button>

            <button
              onClick={() => {
                setIsPaused(true);
                onDirectoryClick?.();
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/15 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors"
            >
              Open Directory
              <ArrowDownCircle className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative h-[380px] md:h-[440px]">
          <motion.div
            className="absolute left-1/2 top-1/2 h-[260px] w-[260px] md:h-[300px] md:w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/40 bg-surface/80 shadow-[0_0_80px_rgba(13,148,136,0.25)]"
            animate={isPaused ? undefined : { rotate: 360 }}
            transition={{ repeat: Infinity, duration: 35, ease: 'linear' }}
          >
            <div className="absolute inset-5 rounded-full border border-surface-200/70" />
            <div className="absolute inset-10 rounded-full border border-surface-200/40" />
            <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
          </motion.div>

          {nodes.map(({ marketplace, index }) => {
            const angle = (index / nodes.length) * 360;
            const orbit = 165 + (index % 3) * 28;

            return (
              <motion.a
                key={marketplace.id}
                href={`http://localhost:${marketplace.port}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute left-1/2 top-1/2"
                style={{ transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(${orbit}px) rotate(-${angle}deg)` }}
                animate={isPaused ? undefined : { rotate: [0, 360] }}
                transition={{ repeat: Infinity, duration: 26 + (index % 6) * 3, ease: 'linear' }}
                title={`Open ${marketplace.name}`}
              >
                <span
                  className="flex items-center gap-1.5 rounded-full border border-surface-200 bg-surface-100/95 px-3 py-1.5 text-xs font-semibold text-white shadow-lg hover:border-primary/60 hover:text-primary transition-colors"
                  style={{ boxShadow: `0 0 25px ${marketplace.color}44` }}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: marketplace.color }} />
                  {marketplace.name}
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </div>
  );
};
