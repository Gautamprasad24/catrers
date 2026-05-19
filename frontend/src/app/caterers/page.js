'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CatererCard from '../../components/CatererCard';
import SearchBar from '../../components/SearchBar';
import FilterPanel from '../../components/FilterPanel';
import AddCatererModal from '../../components/AddCatererModal';
import SkeletonCard from '../../components/SkeletonCard';
import { ChefHat, Plus, SlidersHorizontal, Utensils } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function CaterersPage() {
  const [caterers, setCaterers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState({ min: 0, max: 10000 });
  const [showFilters, setShowFilters] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [sortBy, setSortBy] = useState('rating');

  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const decorRef = useRef(null);
  const statsRef = useRef(null);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroY = useTransform(scrollY, [0, 300], [0, -60]);

  // GSAP hero animation on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        titleRef.current,
        { y: 80, opacity: 0, skewY: 3 },
        { y: 0, opacity: 1, skewY: 0, duration: 1.2 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          '-=0.7'
        )
        .fromTo(
          '.hero-cta',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.15 },
          '-=0.5'
        )
        .fromTo(
          decorRef.current,
          { scale: 0.6, opacity: 0, rotation: -20 },
          { scale: 1, opacity: 0.12, rotation: 0, duration: 1.5, ease: 'elastic.out(1, 0.5)' },
          '-=1.2'
        );

      // Floating animation for decorative element
      gsap.to(decorRef.current, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });

      // Stats counter animation
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.stat-item',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out' }
          );
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Fetch caterers
  useEffect(() => {
    fetchCaterers();
  }, []);

  const fetchCaterers = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API_URL}/api/caterers`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setCaterers(json.data || []);
    } catch (err) {
      setError('Could not load caterers. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCaterer = useCallback(async (formData) => {
    const res = await fetch(`${API_URL}/api/caterers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const json = await res.json();
    if (!res.ok) {
      const msg = json.errors?.join(', ') || json.message || 'Failed to add caterer';
      throw new Error(msg);
    }
    setCaterers((prev) => [json.data, ...prev]);
  }, []);

  const filteredCaterers = useMemo(() => {
    let result = caterers.filter((c) => {
      const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = c.pricePerPlate >= priceFilter.min && c.pricePerPlate <= priceFilter.max;
      return matchesSearch && matchesPrice;
    });

    result.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price_asc') return a.pricePerPlate - b.pricePerPlate;
      if (sortBy === 'price_desc') return b.pricePerPlate - a.pricePerPlate;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    return result;
  }, [caterers, searchQuery, priceFilter, sortBy]);

  const maxPrice = useMemo(() => Math.max(...caterers.map((c) => c.pricePerPlate), 10000), [caterers]);

  const stats = useMemo(() => ({
    total: caterers.length,
    avgRating: caterers.length ? (caterers.reduce((s, c) => s + c.rating, 0) / caterers.length).toFixed(1) : '—',
    cities: new Set(caterers.map((c) => c.location.split(',')[1]?.trim() || c.location)).size,
    cuisines: new Set(caterers.flatMap((c) => c.cuisines)).size,
  }), [caterers]);

  return (
    <div className="min-h-screen bg-[var(--warm-white)]">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative min-h-[62vh] flex flex-col items-center justify-center overflow-hidden px-4 pt-16 pb-12"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A1506] via-[#3D1E0A] to-[#2A1506]" />

        {/* Radial glow */}
        {/* <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[var(--saffron)] opacity-[0.08] blur-[120px]" /> */}

        {/* Decorative mandala-like shape */}
        <div
          ref={decorRef}
          className="absolute right-[5%] top-[10%] w-72 h-72 opacity-0 pointer-events-none"
          style={{ opacity: 0 }}
        >
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="95" stroke="#E8650A" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="75" stroke="#D4A017" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="55" stroke="#E8650A" strokeWidth="0.5" />
            {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle, i) => (
              <line
                key={i}
                x1="100" y1="5"
                x2="100" y2="195"
                stroke="#E8650A"
                strokeWidth="0.3"
                transform={`rotate(${angle} 100 100)`}
              />
            ))}
            <circle cx="100" cy="100" r="6" fill="#E8650A" />
            {[0,60,120,180,240,300].map((angle, i) => (
              <circle
                key={i}
                cx="100" cy="25"
                r="4"
                fill="#D4A017"
                transform={`rotate(${angle} 100 100)`}
              />
            ))}
          </svg>
        </div>

        {/* Decorative left element */}
        <div className="absolute left-[3%] bottom-[20%] opacity-10 rotate-12">
          <Utensils size={80} color="#D4A017" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#E8650A]/30 bg-[#E8650A]/10">
            <ChefHat size={14} className="text-[var(--saffron)]" />
            <span className="text-[var(--saffron)] text-xs font-medium tracking-widest uppercase">
              India's Premier Catering Directory
            </span>
          </div>

          <h1
            ref={titleRef}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] mb-6"
            style={{ opacity: 0 }}
          >
            Find the
            <br />
            <em className="gradient-text not-italic">Perfect</em>
            <br />
            Caterer
          </h1>

          <p
            ref={subtitleRef}
            className="text-white/60 text-lg md:text-xl font-light max-w-xl mx-auto mb-10 leading-relaxed"
            style={{ opacity: 0 }}
          >
            Discover exceptional caterers for weddings, corporate events, and celebrations across India
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="#caterers"
              className="hero-cta opacity-0 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[var(--saffron)] text-white font-medium hover:bg-[var(--ember)] transition-colors"
            >
              Browse Caterers
            </a>
            <button
              onClick={() => setShowModal(true)}
              className="hero-cta opacity-0 inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/20 text-white/80 hover:bg-white/10 transition-colors"
            >
              <Plus size={16} />
              List Your Service
            </button>
          </div>
        </div>

        {/* Bottom fade */}
        {/* <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--warm-white)] to-transparent" /> */}
      </motion.section>

      {/* Stats Bar */}
      <div ref={statsRef} className="bg-white text-red border-y border-[var(--cream)] py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Caterers', value: stats.total },
            { label: 'Avg Rating', value: stats.avgRating },
            { label: 'Cities', value: stats.cities },
            { label: 'Cuisines', value: stats.cuisines },
          ].map((stat, i) => (
            <div key={i} className="stat-item opacity-0">
              <div className="font-display text-3xl font-bold text-[var(--saffron)]">{stat.value}</div>
              <div className="text-xs text-[var(--charcoal)]/50 uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <section id="caterers" className="max-w-7xl mx-auto px-4 py-12">
        {/* Search & Filter Row */}
        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <div className="flex-1">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                showFilters
                  ? 'bg-[var(--saffron)] text-white border-[var(--saffron)]'
                  : 'bg-white border-[var(--cream)] text-[var(--charcoal)] hover:border-[var(--saffron)]'
              }`}
            >
              <SlidersHorizontal size={15} />
              Filters
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-[var(--cream)] bg-white text-sm text-[var(--charcoal)] cursor-pointer hover:border-[var(--saffron)] transition-colors"
            >
              <option value="rating">Top Rated</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="name">Name A–Z</option>
            </select>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--charcoal)] text-white text-sm font-medium hover:bg-[var(--spice)] transition-colors"
            >
              <Plus size={15} />
              <span className="hidden sm:inline">Add Caterer</span>
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <FilterPanel
              priceFilter={priceFilter}
              setPriceFilter={setPriceFilter}
              maxPrice={maxPrice}
            />
          )}
        </AnimatePresence>

        {/* Results count */}
        <AnimatePresence mode="wait">
          {!loading && (
            <motion.p
              key={filteredCaterers.length}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-[var(--charcoal)]/50 mb-6"
            >
              {filteredCaterers.length === 0
                ? 'No caterers match your search'
                : `Showing ${filteredCaterers.length} of ${caterers.length} caterers`}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="font-display text-2xl text-[var(--charcoal)] mb-2">Unable to load caterers</h3>
            <p className="text-[var(--charcoal)]/70 mb-4">{error}</p>
            <button
              onClick={fetchCaterers}
              className="px-6 py-2.5 bg-[var(--saffron)] text-white rounded-xl text-sm hover:bg-[var(--ember)] transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* Skeleton Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Caterer Cards Grid */}
        {!loading && !error && (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredCaterers.map((caterer, index) => (
                <CatererCard key={caterer.id} caterer={caterer} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredCaterers.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <div className="font-display text-7xl mb-4 opacity-20">🍽</div>
            <h3 className="font-display text-2xl text-[var(--charcoal)] mb-2">No caterers found</h3>
            <p className="text-[var(--charcoal)]/50 text-sm">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--cream)] py-8 px-4 text-center">
        <p className="font-display italic text-[var(--charcoal)]/30 text-sm">
          CaterSearch — Every event deserves exceptional food
        </p>
      </footer>

      {/* Add Caterer Modal */}
      <AnimatePresence>
        {showModal && (
          <AddCatererModal onClose={() => setShowModal(false)} onSubmit={handleAddCaterer} />
        )}
      </AnimatePresence>
    </div>
  );
}
