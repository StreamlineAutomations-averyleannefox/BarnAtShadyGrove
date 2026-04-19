/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Users, 
  Wifi, 
  Music, 
  ChevronDown,
  Star,
  CheckCircle2,
  Clock,
  Instagram,
  Facebook,
  ArrowRight
} from 'lucide-react';

// --- Constants & Assets ---
const ASSETS = {
  logo: 'https://i.imgur.com/0we9pPf.png',
  barnHero: 'https://i.imgur.com/HpAgIj5.jpeg',
  brandElements: 'https://i.imgur.com/tnmt3f1.png',
  coupleFence: 'https://i.imgur.com/esq1lLc.png',
  aerialDay: 'https://i.imgur.com/gN40o5I.png',
  brideAisle: 'https://i.imgur.com/tHRfFE7.png',
  bridalPartyKiss: 'https://i.imgur.com/kgJhOdD.png',
  groomsmenPorch: 'https://i.imgur.com/ZT3UKqU.png',
  groomsmenPool: 'https://i.imgur.com/Q7tbyhi.png',
  aerialNight: 'https://i.imgur.com/uI6ez3n.png',
};

const GALLERY_IMAGES = [
  { url: ASSETS.aerialDay, category: 'Venue', title: 'Aerial View' },
  { url: ASSETS.coupleFence, category: 'Couples', title: 'Romantic Portrait' },
  { url: ASSETS.brideAisle, category: 'Ceremony', title: 'The Walk' },
  { url: ASSETS.bridalPartyKiss, category: 'Bridal Party', title: 'Celebration' },
  { url: ASSETS.groomsmenPorch, category: 'Groom Experience', title: 'Groomsmen' },
  { url: ASSETS.groomsmenPool, category: 'Groom Experience', title: 'Groom Saloon' },
  { url: ASSETS.aerialNight, category: 'Evening', title: 'Night Atmosphere' },
  { url: ASSETS.barnHero, category: 'Venue', title: 'The Barn' },
];

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

// --- Components ---

const Lightbox = ({ image, onClose }: { image: string; onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
    className="fixed inset-0 z-[200] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
  >
    <motion.button 
      className="absolute top-8 right-8 text-white/60 hover:text-white transition-colors"
      onClick={onClose}
    >
      <X size={40} />
    </motion.button>
    <motion.img 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      src={image} 
      alt="Gallery Preview" 
      className="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
      referrerPolicy="no-referrer"
    />
  </motion.div>
);

const DetailedBarnSVG = ({ className, isIntro = false, static: isStatic = false }: { className?: string; isIntro?: boolean; static?: boolean }) => {
  const pathVariants = {
    hidden: { pathLength: isStatic ? 1 : 0, opacity: isStatic ? 1 : 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: isStatic ? { duration: 0 } : { 
        pathLength: { delay: i * 0.1, duration: 1.5, ease: "easeInOut" },
        opacity: { delay: i * 0.1, duration: 0.5 }
      }
    })
  };

  return (
    <motion.svg 
      viewBox="0 0 100 100" 
      className={className}
      initial={isStatic ? "visible" : "hidden"}
      animate="visible"
    >
      {/* Main Structure */}
      <motion.path
        d="M15 85 L15 45 L50 20 L85 45 L85 85 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        custom={0}
        variants={pathVariants}
      />
      
      {/* Roof Detail */}
      <motion.path
        d="M12 47 L50 18 L88 47"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        custom={1}
        variants={pathVariants}
      />
      <motion.path
        d="M15 45 L85 45"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="2 2"
        custom={2}
        variants={pathVariants}
      />

      {/* Barn Doors */}
      <motion.path
        d="M35 85 L35 55 L65 55 L65 85"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        custom={3}
        variants={pathVariants}
      />
      {/* X-Brace on Doors */}
      <motion.path
        d="M35 55 L50 70 L65 55 M35 85 L50 70 L65 85"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.4"
        custom={4}
        variants={pathVariants}
      />
      <motion.path
        d="M50 55 L50 85"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.4"
        custom={5}
        variants={pathVariants}
      />

      {/* Windows */}
      <motion.path
        d="M22 55 L30 55 L30 65 L22 65 Z M70 55 L78 55 L78 65 L70 65 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        custom={6}
        variants={pathVariants}
      />
      {/* Window Panes */}
      <motion.path
        d="M26 55 L26 65 M22 60 L30 60 M74 55 L74 65 M70 60 L78 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.3"
        custom={7}
        variants={pathVariants}
      />

      {/* Siding Planks (Subtle) */}
      {[50, 60, 70, 80].map((y, i) => (
        <motion.path
          key={y}
          d={`M15 ${y} L35 ${y} M65 ${y} L85 ${y}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.2"
          opacity="0.3"
          custom={8 + i}
          variants={pathVariants}
        />
      ))}

      {/* Cupola */}
      <motion.path
        d="M45 23 L45 15 L55 15 L55 23 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        custom={12}
        variants={pathVariants}
      />
      <motion.path
        d="M43 15 L50 10 L57 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        custom={13}
        variants={pathVariants}
      />

      {/* Ground Line */}
      <motion.path
        d="M5 85 L95 85"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        custom={14}
        variants={pathVariants}
      />
    </motion.svg>
  );
};

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex items-center gap-4 mb-6"
  >
    <div className="h-px w-8 bg-brand-taupe" />
    <span className="uppercase tracking-[0.4em] text-[10px] font-semibold text-brand-taupe">{children}</span>
  </motion.div>
);

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  key?: React.Key;
}

const FadeIn = ({ children, delay = 0, y = 40 }: FadeInProps) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      <AnimatePresence>
        {selectedImage && (
          <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div 
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-brand-mocha flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Animating Lines from Sides */}
            <motion.div 
              initial={{ width: 0, left: 0 }}
              animate={{ width: "40%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 h-px bg-brand-ivory/20"
            />
            <motion.div 
              initial={{ width: 0, right: 0 }}
              animate={{ width: "40%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 h-px bg-brand-ivory/20"
            />

            <div className="relative w-64 h-64 mb-8">
              <DetailedBarnSVG className="w-full h-full text-brand-ivory" isIntro />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 1 }}
              className="text-center"
            >
              <h1 className="font-serif text-3xl md:text-4xl text-brand-ivory tracking-[0.2em] uppercase mb-2">
                The Barn at Shady Grove
              </h1>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 2.5, duration: 1 }}
                className="h-px bg-brand-gold/40 mx-auto mb-4"
              />
              <p className="text-brand-ivory/60 text-xs tracking-[0.4em] uppercase">
                Romantic Southern Elegance
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="texture-overlay" />
            
            {/* Header */}
            <header className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-brand-ivory/90 backdrop-blur-lg py-4 shadow-sm' : 'bg-transparent py-8'}`}>
              <div className="w-full px-4 md:px-8 lg:px-12 flex justify-between items-center">
                {/* Logo Area - Anchored Far Left */}
                <div className="flex-1 flex justify-start">
                  <a href="#home" className="flex items-center gap-4 group">
                    <div className="relative w-10 h-10 overflow-hidden">
                      <DetailedBarnSVG className={`w-full h-full transition-colors duration-500 ${scrolled ? 'text-brand-mocha' : 'text-white'}`} />
                    </div>
                    <span className={`font-serif text-lg tracking-[0.2em] uppercase transition-colors duration-500 whitespace-nowrap ${scrolled ? 'text-brand-dark' : 'text-white'}`}>
                      The Barn at Shady Grove
                    </span>
                  </a>
                </div>

                {/* Navigation - Centered and Breathable */}
                <nav className="hidden lg:flex flex-[2] justify-center items-center gap-10">
                  {NAV_LINKS.filter(l => l.name !== 'Contact').map((link) => (
                    <a 
                      key={link.name} 
                      href={link.href}
                      className={`text-[10px] uppercase tracking-[0.3em] font-semibold transition-colors duration-500 hover:text-brand-gold ${scrolled ? 'text-brand-dark' : 'text-white'}`}
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>

                {/* CTA - Balanced Far Right */}
                <div className="flex-1 hidden lg:flex justify-end items-center gap-8">
                  <a 
                    href="#contact" 
                    className={`btn-luxury-fill px-7 shadow-none ${!scrolled ? 'bg-white text-brand-mocha border-white hover:bg-brand-mocha hover:text-white' : ''}`}
                  >
                    SCHEDULE A TOUR
                  </a>
                </div>

                <button className={`lg:hidden p-2 transition-colors duration-500 ${scrolled ? 'text-brand-dark' : 'text-white'}`} onClick={() => setIsMenuOpen(true)}>
                  <Menu size={24} />
                </button>
              </div>
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div 
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed inset-0 z-[60] bg-brand-mocha text-white p-12 flex flex-col justify-center"
                >
                  <button className="absolute top-12 right-12" onClick={() => setIsMenuOpen(false)}>
                    <X size={32} />
                  </button>
                  <div className="flex flex-col gap-8">
                    {NAV_LINKS.map((link) => (
                      <a 
                        key={link.name} 
                        href={link.href} 
                        className="font-serif text-4xl hover:text-brand-taupe transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hero Section */}
            <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-mocha">
              <div className="absolute inset-0 z-0">
                <img 
                  src={ASSETS.barnHero} 
                  alt="The Barn at Shady Grove" 
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-mocha/60 via-transparent to-brand-mocha/90" />
              </div>

              <div className="relative z-10 text-center px-6">
                <div className="mb-12">
                  <DetailedBarnSVG className="w-32 h-32 mx-auto text-brand-ivory/40" static />
                </div>

                <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 leading-tight">
                  Where Your Story <br /> <span className="italic font-light">Truly Begins</span>
                </h1>

                <p className="text-brand-ivory/80 text-base md:text-lg tracking-[0.3em] uppercase font-light mb-16">
                  The Barn at Shady Grove — A Timeless Alabama Sanctuary
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                  <a 
                    href="#contact" 
                    className="btn-luxury-fill bg-white text-brand-mocha border-white px-10 py-5 shadow-xl hover:bg-brand-ivory transition-all duration-500"
                  >
                    SCHEDULE A TOUR
                  </a>
                  <a 
                    href="#gallery" 
                    className="btn-luxury-fill bg-white text-brand-mocha border-white px-10 py-5 shadow-md hover:bg-brand-ivory transition-all duration-500"
                  >
                    VIEW GALLERY
                  </a>
                </div>
              </div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/40"
              >
                <ChevronDown size={32} />
              </motion.div>
            </section>

            {/* About Section */}
            <section id="about" className="py-40 bg-brand-ivory relative">
              <div className="luxury-container grid lg:grid-cols-2 gap-24 items-center">
                <div className="relative">
                  <FadeIn y={60}>
                    <div className="relative z-10 rounded-t-full overflow-hidden aspect-[4/5] shadow-2xl border-[12px] border-white bg-white group">
                      <motion.img 
                        initial={{ scale: 1.15 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
                        src={ASSETS.coupleFence} 
                        alt="Romantic Couple Portrait" 
                        className="w-full h-full object-cover contrast-[1.05] saturate-[1.05] transition-transform duration-1000 group-hover:scale-105" 
                        referrerPolicy="no-referrer" 
                      />
                    </div>
                  </FadeIn>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="absolute -bottom-16 -right-16 w-80 h-80 bg-brand-beige/40 rounded-full hidden lg:flex items-center justify-center"
                  >
                    <div className="w-[90%] h-[90%] rounded-full border border-brand-mocha/10 flex items-center justify-center relative overflow-hidden">
                       <div className="texture-overlay opacity-[0.08]" />
                       <DetailedBarnSVG className="w-24 h-24 text-brand-mocha/5" />
                    </div>
                  </motion.div>
                  <div className="absolute top-1/2 -left-12 -translate-y-1/2 vertical-text hidden lg:block">
                    ESTABLISHED 2015 — DOUBLE SPRINGS, AL
                  </div>
                </div>

                <div>
                  <SectionLabel>Our Story</SectionLabel>
                  <FadeIn delay={0.2}>
                    <h2 className="text-5xl md:text-6xl text-brand-dark mb-8 leading-tight">
                      Rustic Luxury <br /> <span className="italic">Southern Grace</span>
                    </h2>
                  </FadeIn>
                  <FadeIn delay={0.4}>
                    <p className="text-brand-mocha/80 text-lg leading-relaxed mb-8">
                      Nestled on a private 9-acre property on the edge of the majestic Bankhead Forest, The Barn at Shady Grove was built with a single purpose: to host the most beautiful weddings in Alabama.
                    </p>
                    <p className="text-brand-mocha/80 text-lg leading-relaxed mb-12">
                      Located just 6 miles from Smith Lake, our venue offers a secluded, romantic atmosphere that feels worlds away, yet provides every modern comfort. From our climate-controlled barn to our lush outdoor grounds, every detail is designed for your perfect day.
                    </p>
                  </FadeIn>
                  
                  <div className="grid grid-cols-2 gap-12 pt-8 border-t border-brand-mocha/10">
                    <div>
                      <p className="text-4xl font-serif text-brand-mocha mb-2">500+</p>
                      <p className="text-[10px] uppercase tracking-widest text-brand-taupe font-bold">Weddings Hosted</p>
                    </div>
                    <div>
                      <p className="text-4xl font-serif text-brand-mocha mb-2">9+</p>
                      <p className="text-[10px] uppercase tracking-widest text-brand-taupe font-bold">Years of Experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="py-40 bg-brand-beige relative overflow-hidden">
              <div className="luxury-container">
                <div className="grid lg:grid-cols-2 gap-24 items-center mb-40">
                  <FadeIn>
                    <SectionLabel>The Venue</SectionLabel>
                    <h2 className="text-5xl md:text-6xl text-brand-dark mb-8 leading-tight">A Sanctuary <br /> <span className="italic">of Beauty</span></h2>
                    <p className="text-brand-mocha/80 text-lg leading-relaxed mb-8">
                      Our 9-acre estate offers a variety of stunning backdrops for your celebration. From the grand architecture of the barn to the serene outdoor ceremony sites, every corner of Shady Grove is a photographer's dream.
                    </p>
                    <div className="relative rounded-2xl overflow-hidden aspect-video shadow-xl group">
                      <motion.img 
                        initial={{ scale: 1.1 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
                        src={ASSETS.aerialDay} 
                        alt="Aerial view of the venue" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                        referrerPolicy="no-referrer" 
                      />
                    </div>
                  </FadeIn>
                  <div className="space-y-12">
                    <div className="grid grid-cols-2 gap-10">
                      {[
                        { icon: <Clock size={24} />, title: "Climate Controlled", desc: "Fully heated and air-conditioned year-round comfort." },
                        { icon: <Users size={24} />, title: "250 Guests", desc: "Spacious seating for large, joyous celebrations." },
                        { icon: <Wifi size={24} />, title: "Fiber Internet", desc: "High-speed connectivity for you and your guests." },
                        { icon: <Music size={24} />, title: "Sound System", desc: "Professional audio and DJ support included." }
                      ].map((feature, i) => (
                        <FadeIn key={i} delay={i * 0.1}>
                          <div className="space-y-4">
                            <div className="w-12 h-12 rounded-full bg-brand-taupe/10 flex items-center justify-center text-brand-taupe transition-colors duration-500 hover:bg-brand-taupe/20">
                              {feature.icon}
                            </div>
                            <h3 className="font-serif text-xl">{feature.title}</h3>
                            <p className="text-sm text-brand-mocha/60">{feature.desc}</p>
                          </div>
                        </FadeIn>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Groom Saloon Section */}
                <div className="grid lg:grid-cols-2 gap-24 items-center">
                  <div className="order-2 lg:order-1 grid grid-cols-2 gap-8">
                    <FadeIn y={30}>
                      <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-lg group">
                        <motion.img 
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                          src={ASSETS.groomsmenPorch} 
                          alt="Groomsmen on the porch" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer" 
                        />
                      </div>
                    </FadeIn>
                    <FadeIn y={30} delay={0.2}>
                      <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-lg mt-16 group">
                        <motion.img 
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                          src={ASSETS.groomsmenPool} 
                          alt="Groomsmen playing pool" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer" 
                        />
                      </div>
                    </FadeIn>
                  </div>
                  <div className="order-1 lg:order-2">
                    <SectionLabel>Groom Experience</SectionLabel>
                    <h2 className="text-5xl md:text-6xl text-brand-dark mb-8 leading-tight">The <br /> <span className="italic">Groom Saloon</span></h2>
                    <p className="text-brand-mocha/80 text-lg leading-relaxed mb-8">
                      A relaxed, masculine sanctuary designed specifically for the gentlemen. From a game of pool to relaxing on the porch, it's the perfect space to prepare for the big moment.
                    </p>
                    <ul className="space-y-4">
                      {['Private Porch Access', 'Billiard Table', 'Comfortable Seating', 'Climate Controlled'].map((item) => (
                        <li key={item} className="flex items-center gap-3 text-brand-mocha/70">
                          <CheckCircle2 size={18} className="text-brand-taupe" />
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="py-40 bg-brand-ivory">
              <div className="luxury-container">
                <FadeIn>
                  <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-xl">
                      <SectionLabel>Gallery</SectionLabel>
                      <h2 className="text-5xl md:text-6xl text-brand-dark leading-tight">Capturing the <br /><span className="italic">Magic</span></h2>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      {['All', 'Venue', 'Ceremony', 'Couples', 'Bridal Party', 'Groom Experience', 'Evening'].map((cat) => (
                        <button 
                          key={cat}
                          onClick={() => setGalleryFilter(cat)}
                          className={`text-[10px] uppercase tracking-[0.2em] font-bold px-5 py-2.5 border transition-all duration-700 ${galleryFilter === cat ? 'bg-brand-mocha text-white border-brand-mocha shadow-lg shadow-brand-mocha/20' : 'text-brand-taupe border-brand-mocha/10 hover:border-brand-mocha'}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                  <AnimatePresence mode="popLayout">
                    {GALLERY_IMAGES.filter(img => galleryFilter === 'All' || img.category === galleryFilter).map((img, i) => (
                      <motion.div 
                        key={img.url}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.5 }}
                        className="relative group cursor-zoom-in overflow-hidden rounded-xl break-inside-avoid"
                        onClick={() => setSelectedImage(img.url)}
                      >
                        <img 
                          src={img.url} 
                          alt={img.title} 
                          className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center">
                          <p className="text-white text-[10px] uppercase tracking-[0.3em] font-bold mb-2">{img.category}</p>
                          <h3 className="text-white font-serif text-2xl">{img.title}</h3>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </section>

            {/* Closing Visual Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
              <motion.div 
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 2 }}
                className="absolute inset-0"
              >
                <img src={ASSETS.aerialNight} alt="Night aerial view" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-brand-dark/40" />
              </motion.div>
              <div className="relative z-10 text-center px-6">
                <FadeIn>
                  <h2 className="text-5xl md:text-8xl text-white font-serif mb-8 italic">A Night to Remember</h2>
                  <p className="text-white/80 text-lg tracking-[0.3em] uppercase font-light">Under the Alabama Stars</p>
                </FadeIn>
              </div>
            </section>

            {/* Reviews Section */}
            <section id="reviews" className="py-40 bg-brand-mocha text-brand-ivory overflow-hidden relative">
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none">
                <DetailedBarnSVG className="w-full h-full scale-150" static />
              </div>
              
              <div className="luxury-container relative z-10">
                <FadeIn>
                  <div className="text-center mb-24">
                    <SectionLabel>Testimonials</SectionLabel>
                    <h2 className="text-5xl md:text-7xl mb-8">Kind Words</h2>
                    <div className="flex justify-center gap-2 text-brand-gold">
                      {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} className="shadow-sm" />)}
                    </div>
                  </div>
                </FadeIn>

                <div className="grid md:grid-cols-3 gap-16">
                  {[
                    { name: "Sarah & James", text: "The Barn at Shady Grove was everything we dreamed of and more. The staff was incredible, and the venue is absolutely breathtaking." },
                    { name: "Michael & Emily", text: "We couldn't have asked for a better place to start our lives together. The bridal suite was perfect for getting ready!" },
                    { name: "Jessica & David", text: "Rustic luxury at its finest. Our guests are still talking about how beautiful the outdoor ceremony site was." },
                  ].map((review, i) => (
                    <div key={i}>
                      <FadeIn delay={i * 0.15} y={30}>
                        <div className="relative p-12 border border-brand-ivory/10 bg-brand-ivory/5 backdrop-blur-sm rounded-2xl transition-all duration-700 hover:bg-brand-ivory/10 hover:border-brand-ivory/20 group">
                          <p className="text-xl font-serif italic mb-8 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">"{review.text}"</p>
                          <div className="flex items-center gap-4">
                            <div className="h-px w-8 bg-brand-gold transition-all duration-700 group-hover:w-12" />
                            <span className="uppercase tracking-widest text-[10px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">{review.name}</span>
                          </div>
                        </div>
                      </FadeIn>
                    </div>
                  ))}
                </div>

                <div className="mt-24 flex flex-wrap justify-center gap-12 opacity-40 grayscale">
                  <div className="flex items-center gap-3 font-serif text-xl"><CheckCircle2 /> Best of Weddings</div>
                  <div className="flex items-center gap-3 font-serif text-xl"><CheckCircle2 /> Couples' Choice</div>
                  <div className="flex items-center gap-3 font-serif text-xl"><CheckCircle2 /> Hall of Fame</div>
                </div>
              </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="py-40 bg-brand-ivory">
              <div className="max-w-4xl mx-auto px-6">
                <FadeIn>
                  <div className="text-center mb-20">
                    <SectionLabel>FAQ</SectionLabel>
                    <h2 className="text-5xl md:text-7xl text-brand-dark leading-tight">Common <span className="italic">Questions</span></h2>
                  </div>
                </FadeIn>
                
                <div className="space-y-4">
                  {[
                    { q: "What is your guest capacity?", a: "We can comfortably accommodate up to 250 guests for both indoor and outdoor celebrations." },
                    { q: "Is the venue climate controlled?", a: "Yes! The Barn at Shady Grove is fully climate controlled with heating and air conditioning, making it perfect for weddings year-round." },
                    { q: "Are tables and chairs included?", a: "Yes, we provide tables and chairs for both your ceremony and reception as part of our venue rental." },
                    { q: "Do you have bridal and groom spaces?", a: "Absolutely. We offer a luxurious Bridal Cottage and a relaxed Groom Saloon for your wedding party." },
                  ].map((item, i) => (
                    <FadeIn key={i} delay={i * 0.1}>
                      <details className="group border-b border-brand-mocha/10 pb-4">
                        <summary className="flex justify-between items-center cursor-pointer list-none font-serif text-2xl text-brand-mocha py-6 group-hover:pl-2 transition-all duration-500">
                          {item.q}
                          <motion.div className="group-open:rotate-180 transition-transform duration-500"><ChevronDown /></motion.div>
                        </summary>
                        <div className="text-brand-mocha/70 text-lg leading-relaxed pt-2 pb-6 px-2">
                          {item.a}
                        </div>
                      </details>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-48 bg-brand-beige relative overflow-hidden">
              <div className="luxury-container grid lg:grid-cols-2 gap-24 relative z-10">
                <div>
                  <FadeIn>
                    <SectionLabel>Contact Us</SectionLabel>
                    <h2 className="text-5xl md:text-7xl text-brand-dark mb-8 leading-tight">Begin Your <br /> <span className="italic">Journey</span></h2>
                    <p className="text-brand-mocha/80 text-lg mb-12 italic">Tours are by appointment only. We would love to show you around our beautiful property.</p>
                  </FadeIn>

                  <div className="space-y-12 mt-16">
                    {[
                      { icon: <MapPin className="text-brand-taupe mt-1" />, label: "Location", val: "28233 Hwy 195, Double Springs, Alabama" },
                      { icon: <Phone className="text-brand-taupe mt-1" />, label: "Phone", val: "256-502-8033 / 205-272-4294" },
                      { icon: <Mail className="text-brand-taupe mt-1" />, label: "Email", val: "preuitt@mindspring.com" }
                    ].map((item, i) => (
                      <FadeIn key={i} delay={0.2 + i * 0.1}>
                        <div className="flex items-start gap-6 group hover:translate-x-2 transition-transform duration-500">
                          {item.icon}
                          <div>
                            <p className="font-serif text-xl text-brand-mocha mb-1">{item.label}</p>
                            <p className="text-brand-mocha/60 group-hover:text-brand-mocha transition-colors">{item.val}</p>
                          </div>
                        </div>
                      </FadeIn>
                    ))}
                  </div>
                </div>

                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-brand-ivory p-12 rounded-3xl shadow-xl border border-brand-mocha/5"
                >
                  <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-taupe">Name</label>
                        <input type="text" className="w-full bg-transparent border-b border-brand-mocha/20 py-3 focus:border-brand-mocha transition-colors outline-none font-serif text-lg" placeholder="Your Name" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-taupe">Email</label>
                        <input type="email" className="w-full bg-transparent border-b border-brand-mocha/20 py-3 focus:border-brand-mocha transition-colors outline-none font-serif text-lg" placeholder="Your Email" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-brand-taupe">Message</label>
                      <textarea rows={4} className="w-full bg-transparent border-b border-brand-mocha/20 py-3 focus:border-brand-mocha transition-colors outline-none font-serif text-lg resize-none" placeholder="Tell us about your dream wedding..."></textarea>
                    </div>
                    <button type="submit" className="btn-luxury-fill w-full py-5">SCHEDULE MY TOUR</button>
                  </form>
                </motion.div>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-24 bg-brand-ivory border-t border-brand-mocha/5">
              <div className="luxury-container text-center">
                <DetailedBarnSVG className="w-16 h-16 mx-auto mb-12 text-brand-mocha/20" />
                <div className="flex justify-center gap-8 mb-12">
                  <a href="#" className="text-brand-mocha/40 hover:text-brand-mocha transition-colors"><Facebook size={20} /></a>
                  <a href="#" className="text-brand-mocha/40 hover:text-brand-mocha transition-colors"><Instagram size={20} /></a>
                </div>
                <p className="text-brand-mocha/40 text-[10px] uppercase tracking-[0.3em]">
                  © {new Date().getFullYear()} THE BARN AT SHADY GROVE. ALL RIGHTS RESERVED.
                </p>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
