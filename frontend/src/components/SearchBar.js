'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { gsap } from 'gsap';

export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    if (value) {
      gsap.to(iconRef.current, { scale: 1.2, color: '#E8650A', duration: 0.2 });
    } else {
      gsap.to(iconRef.current, { scale: 1, color: '#9A8F85', duration: 0.2 });
    }
  }, [value]);

  return (
    <div className="relative group">
      <div
        ref={iconRef}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--charcoal)]/40 pointer-events-none transition-colors"
      >
        <Search size={17} />
      </div>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by caterer name…"
        className="w-full pl-11 pr-10 py-3 rounded-xl border border-[var(--cream)] bg-white text-[var(--charcoal)] text-sm placeholder:text-[var(--charcoal)]/30 focus:border-[var(--saffron)] transition-colors"
      />
      {value && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--charcoal)]/30 hover:text-[var(--saffron)] transition-colors p-1"
        >
          <X size={14} />
        </motion.button>
      )}
    </div>
  );
}
