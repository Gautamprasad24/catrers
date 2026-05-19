'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, IndianRupee, ChefHat, X, Phone, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: Math.min(i * 0.06, 0.4),
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.25 },
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: 20,
    transition: { duration: 0.2 },
  },
};

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? '#D4A017' : 'none'}
          stroke={star <= Math.round(rating) ? '#D4A017' : '#D9CFC4'}
          strokeWidth="2"
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

const accentPalette = [
  { bg: '#FFF3E8', border: '#FDDCBD', dot: '#E8650A' },
  { bg: '#F0F5E8', border: '#D4E4B8', dot: '#6B7C4A' },
  { bg: '#FDF5E0', border: '#F5DFA0', dot: '#D4A017' },
  { bg: '#F5EEFF', border: '#DEC8F8', dot: '#7B5EA7' },
  { bg: '#E8F5F0', border: '#B8E0D4', dot: '#2D7F62' },
];

// Generate a placeholder food image URL based on caterer index
function getCatererImage(caterer, index) {
  // Using picsum for placeholder food images; in production replace with real images
  const seeds = [10, 25, 42, 67, 91, 112, 133, 158, 174, 200, 220, 240, 260, 280];
  const seed = seeds[index % seeds.length];
  return `https://picsum.photos/seed/food${seed}/400/500`;
}

// --- Detail Popup Modal ---
function CatererModal({ caterer, index, accent, onClose }) {
  const image = getCatererImage(caterer, index);

  const phone = caterer.phone?.trim();
  const whatsapp = caterer.whatsapp?.trim();
  const hasPhone = /^\d{10}$/.test(phone || '');
  const hasWhatsapp = /^\d{10}$/.test(whatsapp || '');

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="overlay"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(30,20,10,0.55)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
      >
        {/* Modal */}
        <motion.div
          key="modal"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          style={{ maxHeight: '90vh' }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow hover:bg-white transition-colors"
          >
            <X size={16} className="text-gray-600" />
          </button>

          {/* LEFT — Image */}
          <div className="md:w-2/5 w-full h-56 md:h-auto relative flex-shrink-0 overflow-hidden">
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                background: `linear-gradient(135deg, ${accent.bg}, ${accent.border})`,
              }}
            />
            <img
              src={image}
              alt={caterer.name}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            {/* gradient overlay on image */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)' }} />
            {/* Price badge on image */}
            <div
              className="absolute bottom-4 left-4 flex items-center gap-0.5 px-3 py-1.5 rounded-full text-white font-bold text-sm shadow-lg"
              style={{ background: accent.dot }}
            >
              <IndianRupee size={13} strokeWidth={2.5} />
              {caterer.pricePerPlate.toLocaleString('en-IN')}
              <span className="font-normal text-white/80 text-xs ml-0.5">/ plate</span>
            </div>
          </div>

          {/* RIGHT — Content */}
          <div className="flex-1 flex flex-col overflow-y-auto p-6 md:p-8">
            {/* Header */}
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1">
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                  style={{ background: accent.bg, color: accent.dot }}
                >
                  <Star size={10} fill={accent.dot} />
                  {caterer.rating.toFixed(1)}
                </div>
                <StarRating rating={caterer.rating} />
              </div>
              <h2
                className="text-2xl font-bold leading-tight mb-1"
                style={{ color: '#1a1208', fontFamily: 'Georgia, serif' }}
              >
                {caterer.name}
              </h2>
              <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                <MapPin size={13} />
                <span>{caterer.location}</span>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-100 mb-5" />

            {/* Description */}
            <div className="mb-5">
              <p className="text-gray-500 text-sm leading-relaxed">
                {caterer.description || 'No description has been added for this caterer yet.'}
              </p>
            </div>

            {/* Menu / Cuisines */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <UtensilsCrossed size={14} style={{ color: accent.dot }} />
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Menu Highlights</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {caterer.cuisines.map((cuisine) => (
                  <span
                    key={cuisine}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{ background: accent.bg, color: accent.dot, border: `1px solid ${accent.border}` }}
                  >
                    {cuisine}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 text-gray-600">
                  <Phone size={14} style={{ color: accent.dot }} />
                  <span>{hasPhone ? phone : 'Contact not added'}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 text-gray-600">
                  <MessageCircle size={14} style={{ color: '#25D366' }} />
                  <span>{hasWhatsapp ? whatsapp : 'WhatsApp not added'}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-auto">
              <a
                href={hasPhone ? `tel:${phone}` : undefined}
                aria-disabled={!hasPhone}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold text-white transition-opacity ${
                  hasPhone ? 'hover:opacity-90 active:scale-95' : 'opacity-50 pointer-events-none'
                }`}
                style={{ background: accent.dot }}
              >
                <Phone size={15} />
                {hasPhone ? 'Call Now' : 'No Phone'}
              </a>
              <a
                href={hasWhatsapp ? `https://wa.me/91${whatsapp}?text=Hi%20${encodeURIComponent(caterer.name)}%2C%20I'm%20interested%20in%20your%20catering%20service!` : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!hasWhatsapp}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold transition-opacity ${
                  hasWhatsapp ? 'hover:opacity-90 active:scale-95' : 'opacity-50 pointer-events-none'
                }`}
                style={{ background: '#25D366', color: '#fff' }}
              >
                <MessageCircle size={15} />
                {hasWhatsapp ? 'WhatsApp' : 'No WhatsApp'}
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// --- Main Card ---
export default function CatererCard({ caterer, index }) {
  const accent = accentPalette[index % accentPalette.length];
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.div
        layout
        custom={index}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
        className="card-glow group relative bg-white rounded-2xl overflow-hidden border border-[var(--cream)] cursor-default transition-shadow"
        style={{ willChange: 'transform' }}
      >
        {/* Top accent band */}
        <div
          className="h-1.5 w-full"
          style={{ background: `linear-gradient(90deg, ${accent.dot}, ${accent.dot}88)` }}
        />

        {/* Card header */}
        <div className="p-5 pb-3">
          <div className="flex items-start justify-between mb-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold font-display"
              style={{ background: accent.bg, border: `1px solid ${accent.border}`, color: accent.dot }}
            >
              {caterer.name.charAt(0)}
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-full" style={{ background: accent.bg }}>
                <span className="text-sm font-bold" style={{ color: accent.dot }}>{caterer.rating.toFixed(1)}</span>
                <StarRating rating={caterer.rating} />
              </div>
            </div>
          </div>

          <h3 className="font-display font-bold text-[var(--charcoal)] text-lg leading-tight mb-1 group-hover:text-[var(--saffron)] transition-colors">
            {caterer.name}
          </h3>

          <div className="flex items-center gap-1.5 text-[var(--charcoal)]/50 text-xs mb-4">
            <MapPin size={11} />
            <span>{caterer.location}</span>
          </div>

          <div className="h-px bg-[var(--cream)] mb-4" />

          <div className="flex items-center justify-between mb-4">
            <span className="text-[var(--charcoal)]/40 text-xs uppercase tracking-wider">Per plate</span>
            <div className="flex items-center gap-0.5 font-display font-bold text-xl text-[var(--charcoal)]">
              <IndianRupee size={15} strokeWidth={2.5} />
              {caterer.pricePerPlate.toLocaleString('en-IN')}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {caterer.cuisines.slice(0, 3).map((cuisine) => (
              <span
                key={cuisine}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-medium tracking-wide"
                style={{ background: accent.bg, color: accent.dot, border: `1px solid ${accent.border}` }}
              >
                {cuisine}
              </span>
            ))}
            {caterer.cuisines.length > 3 && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] text-[var(--charcoal)]/40 bg-[var(--cream)]">
                +{caterer.cuisines.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="px-5 pb-5 pt-2">
          <motion.button
            onClick={() => setShowModal(true)}
            className="w-full py-2 rounded-xl text-xs font-medium text-center transition-colors cursor-pointer"
            style={{
              background: accent.bg,
              color: accent.dot,
              border: `1px solid ${accent.border}`,
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="flex items-center justify-center gap-1.5">
              <ChefHat size={12} />
              View Details
            </span>
          </motion.button>
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <CatererModal
            caterer={caterer}
            index={index}
            accent={accent}
            onClose={() => setShowModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
