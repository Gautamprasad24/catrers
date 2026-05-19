'use client';

import { motion } from 'framer-motion';
import { IndianRupee } from 'lucide-react';

export default function FilterPanel({ priceFilter, setPriceFilter, maxPrice }) {
  const presets = [
    { label: 'Under ₹500', min: 0, max: 500 },
    { label: '₹500–₹800', min: 500, max: 800 },
    { label: '₹800–₹1200', min: 800, max: 1200 },
    { label: 'Above ₹1200', min: 1200, max: maxPrice },
    { label: 'All', min: 0, max: maxPrice },
  ];

  const isActive = (preset) => preset.min === priceFilter.min && preset.max === priceFilter.max;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden mb-6"
    >
      <div className="bg-white rounded-2xl border border-[var(--cream)] p-5">
        <div className="flex items-center gap-2 mb-4">
          <IndianRupee size={14} className="text-[var(--saffron)]" />
          <span className="text-sm font-medium text-[var(--charcoal)]">Price per plate</span>
          <span className="ml-auto text-sm text-[var(--saffron)] font-medium">
            ₹{priceFilter.min.toLocaleString('en-IN')} – ₹{priceFilter.max.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Range slider */}
        <div className="mb-5 space-y-3">
          <div>
            <label className="text-xs text-[var(--charcoal)]/40 mb-1 block">Min Price</label>
            <input
              type="range"
              min="0"
              max={maxPrice}
              step="50"
              value={priceFilter.min}
              onChange={(e) => setPriceFilter((p) => ({ ...p, min: Math.min(Number(e.target.value), p.max - 50) }))}
              className="w-full accent-[#E8650A] cursor-pointer"
            />
          </div>
          <div>
            <label className="text-xs text-[var(--charcoal)]/40 mb-1 block">Max Price</label>
            <input
              type="range"
              min="0"
              max={maxPrice}
              step="50"
              value={priceFilter.max}
              onChange={(e) => setPriceFilter((p) => ({ ...p, max: Math.max(Number(e.target.value), p.min + 50) }))}
              className="w-full accent-[#E8650A] cursor-pointer"
            />
          </div>
        </div>

        {/* Quick presets */}
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => (
            <motion.button
              key={preset.label}
              onClick={() => setPriceFilter({ min: preset.min, max: preset.max })}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                isActive(preset)
                  ? 'bg-[var(--saffron)] text-white border-[var(--saffron)]'
                  : 'bg-white text-[var(--charcoal)]/60 border-[var(--cream)] hover:border-[var(--saffron)]'
              }`}
            >
              {preset.label}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
