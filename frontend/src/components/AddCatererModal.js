'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, ChefHat, AlertCircle, CheckCircle, Phone, MessageCircle, FileText } from 'lucide-react';
import { gsap } from 'gsap';

// ✅ CRITICAL: InputField must be defined OUTSIDE the component.
function InputField({ label, field, value, onChange, placeholder, type = 'text', hint, error, icon }) {
  return (
    <div>
      <label className="block text-xs font-medium text-[var(--charcoal)]/60 mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--charcoal)]/30">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(field, e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className={`w-full py-2.5 rounded-xl border text-sm text-[var(--charcoal)] bg-[var(--warm-white)] placeholder:text-[var(--charcoal)]/25 transition-colors focus:outline-none ${icon ? 'pl-9 pr-4' : 'px-4'
            } ${error
              ? 'border-red-300 focus:border-red-400'
              : 'border-[var(--cream)] focus:border-[var(--saffron)]'
            }`}
        />
      </div>
      {hint && !error && (
        <p className="text-[10px] text-[var(--charcoal)]/35 mt-1">{hint}</p>
      )}
      {error && (
        <p className="text-[10px] text-red-500 mt-1 flex items-center gap-1">
          <AlertCircle size={10} /> {error}
        </p>
      )}
    </div>
  );
}

function TextAreaField({ label, field, value, onChange, placeholder, hint, error }) {
  return (
    <div>
      <label className="block text-xs font-medium text-[var(--charcoal)]/60 mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        placeholder={placeholder}
        rows={3}
        autoComplete="off"
        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-[var(--charcoal)] bg-[var(--warm-white)] placeholder:text-[var(--charcoal)]/25 transition-colors focus:outline-none resize-none ${error
            ? 'border-red-300 focus:border-red-400'
            : 'border-[var(--cream)] focus:border-[var(--saffron)]'
          }`}
      />
      {hint && !error && (
        <p className="text-[10px] text-[var(--charcoal)]/35 mt-1">{hint}</p>
      )}
      {error && (
        <p className="text-[10px] text-red-500 mt-1 flex items-center gap-1">
          <AlertCircle size={10} /> {error}
        </p>
      )}
    </div>
  );
}

// Section divider
function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 pt-1">
      <div className="h-px flex-1 bg-[var(--cream)]" />
      <span className="text-[10px] uppercase tracking-widest text-[var(--charcoal)]/30 font-medium">{children}</span>
      <div className="h-px flex-1 bg-[var(--cream)]" />
    </div>
  );
}

const EMPTY_FORM = {
  name: '',
  location: '',
  pricePerPlate: '',
  cuisines: '',
  rating: '',
  phone: '',
  whatsapp: '',
  description: '',
};

export default function AddCatererModal({ onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    if (modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { scale: 0.92, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.5)' }
      );
    }
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      // If "same as phone" is checked and phone changes, sync whatsapp
      if (field === 'phone' && sameAsPhone) {
        updated.whatsapp = value;
      }
      return updated;
    });
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setServerError('');
  };

  const handleSameAsPhone = (checked) => {
    setSameAsPhone(checked);
    if (checked) {
      setForm((prev) => ({ ...prev, whatsapp: prev.phone }));
      setErrors((prev) => ({ ...prev, whatsapp: '' }));
    }
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = 'At least 2 characters required';
    if (!form.location.trim())
      e.location = 'Location is required';
    const price = Number(form.pricePerPlate);
    if (form.pricePerPlate === '' || isNaN(price) || price < 0)
      e.pricePerPlate = 'Enter a valid positive number';
    const cuisineArr = form.cuisines.split(',').map((s) => s.trim()).filter(Boolean);
    if (cuisineArr.length === 0)
      e.cuisines = 'At least one cuisine required';
    const r = Number(form.rating);
    if (form.rating === '' || isNaN(r) || r < 0 || r > 5)
      e.rating = 'Enter a rating between 0 and 5';
    // Phone — required, 10 digits
    if (!form.phone.trim())
      e.phone = 'Contact number is required';
    else if (!/^\d{10}$/.test(form.phone.trim()))
      e.phone = 'Enter a valid 10-digit phone number';
    // WhatsApp — required, 10 digits
    if (!form.whatsapp.trim())
      e.whatsapp = 'WhatsApp number is required';
    else if (!/^\d{10}$/.test(form.whatsapp.trim()))
      e.whatsapp = 'Enter a valid 10-digit number';
    if (!form.description.trim())
      e.description = 'Description is required';
    else if (form.description.trim().length < 10)
      e.description = 'Description should be at least 10 characters';
    return e;
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      gsap.fromTo(
        modalRef.current,
        { x: -10 },
        { x: 0, duration: 0.5, ease: 'elastic.out(4, 0.3)' }
      );
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit({
        name: form.name.trim(),
        location: form.location.trim(),
        pricePerPlate: Number(form.pricePerPlate),
        cuisines: form.cuisines.split(',').map((s) => s.trim()).filter(Boolean),
        rating: Number(form.rating),
        phone: form.phone.trim(),
        whatsapp: form.whatsapp.trim(),
        description: form.description.trim(),
      });
      setSuccess(true);
      setTimeout(onClose, 1600);
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(26,20,16,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={modalRef}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        style={{ opacity: 0 }}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[var(--charcoal)] to-[var(--spice)] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--saffron)]/20 flex items-center justify-center">
              <ChefHat size={18} className="text-[var(--saffron)]" />
            </div>
            <div>
              <h2 className="font-display text-white font-bold text-lg">Add a Caterer</h2>
              <p className="text-white/40 text-xs">Fill in the details below</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
          {success ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-500" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--charcoal)] mb-1">
                Added Successfully!
              </h3>
              <p className="text-[var(--charcoal)]/50 text-sm">The caterer is now listed.</p>
            </motion.div>
          ) : (
            <>
              {/* ── Basic Info ── */}
              <SectionLabel>Basic Info</SectionLabel>

              <InputField
                label="Caterer Name"
                field="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Spice Garden Catering"
                error={errors.name}
              />
              <InputField
                label="Location"
                field="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Mumbai, Maharashtra"
                error={errors.location}
              />
              <InputField
                label="Price per Plate (₹)"
                field="pricePerPlate"
                value={form.pricePerPlate}
                onChange={handleChange}
                type="number"
                placeholder="e.g. 750"
                error={errors.pricePerPlate}
              />
              <InputField
                label="Cuisines"
                field="cuisines"
                value={form.cuisines}
                onChange={handleChange}
                placeholder="e.g. North Indian, Mughlai, Chinese"
                hint="Comma-separated list of cuisines"
                error={errors.cuisines}
              />
              <InputField
                label="Rating (0–5)"
                field="rating"
                value={form.rating}
                onChange={handleChange}
                type="number"
                placeholder="e.g. 4.5"
                hint="Enter a value between 0 and 5"
                error={errors.rating}
              />

              {/* ── Contact ── */}
              <SectionLabel>Contact Details</SectionLabel>

              <InputField
                label="Phone Number"
                field="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                placeholder="e.g. 9876543210"
                hint="10-digit Indian mobile number"
                error={errors.phone}
                icon={<Phone size={13} />}
              />

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-medium text-[var(--charcoal)]/60 uppercase tracking-wider">
                    WhatsApp Number
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={sameAsPhone}
                      onChange={(e) => handleSameAsPhone(e.target.checked)}
                      className="w-3 h-3 accent-[var(--saffron)]"
                    />
                    <span className="text-[10px] text-[var(--charcoal)]/40">Same as phone</span>
                  </label>
                </div>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--charcoal)]/30">
                    <MessageCircle size={13} />
                  </div>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => handleChange('whatsapp', e.target.value)}
                    placeholder="e.g. 9876543210"
                    disabled={sameAsPhone}
                    autoComplete="off"
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm text-[var(--charcoal)] bg-[var(--warm-white)] placeholder:text-[var(--charcoal)]/25 transition-colors focus:outline-none ${sameAsPhone ? 'opacity-50 cursor-not-allowed' : ''
                      } ${errors.whatsapp
                        ? 'border-red-300 focus:border-red-400'
                        : 'border-[var(--cream)] focus:border-[var(--saffron)]'
                      }`}
                  />
                </div>
                {errors.whatsapp && (
                  <p className="text-[10px] text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle size={10} /> {errors.whatsapp}
                  </p>
                )}
              </div>

              {/* ── Description ── */}
              <SectionLabel>About</SectionLabel>

              <TextAreaField
                label="Description"
                field="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your catering service, specialities, event types you cater to…"
                hint="Shown in the caterer detail popup"
                error={errors.description}
              />

              {serverError && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600"
                >
                  <AlertCircle size={14} className="shrink-0" />
                  {serverError}
                </motion.div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!success && (
          <div className="px-6 pb-6 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[var(--cream)] text-sm text-[var(--charcoal)]/60 hover:bg-[var(--cream)] transition-colors"
            >
              Cancel
            </button>
            <motion.button
              onClick={handleSubmit}
              disabled={submitting}
              whileHover={{ scale: submitting ? 1 : 1.02 }}
              whileTap={{ scale: submitting ? 1 : 0.97 }}
              className="flex-1 py-2.5 rounded-xl bg-[var(--saffron)] text-white text-sm font-medium hover:bg-[var(--ember)] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                  Saving…
                </>
              ) : (
                <>
                  <Plus size={14} />
                  Add Caterer
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
