'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Menu, 
  X, 
  Phone, 
  Instagram, 
  Mail, 
  MapPin, 
  Star, 
  ArrowRight, 
  Scissors, 
  Award, 
  Coffee, 
  ChevronRight,
  ImageOff,
  Briefcase,
  Smile,
  UserPlus,
  Sparkles,
  Zap
} from 'lucide-react';

// --- Types ---
interface Brand {
  name: string;
  tagline: string;
  description: string;
  industry: string;
  region: string;
  currency: string;
  vibe: string;
}

interface Product {
  name: string;
  description: string;
  price: string;
  image_url: string;
}

// --- Components ---

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[#1A1A1A] to-[#333] ${fallbackClassName || className || ''}`}>
        <ImageOff size={32} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}

const useScrollReveal = () => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
};

export default function AdisSaloon() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const brand = {
    name: "Adis Saloon",
    tagline: "Where Precision Meets Prestige in Hair Artistry.",
    description: "A premier unisex salon dedicated to delivering bespoke hair styling, cutting, and coloring services with unparalleled expertise in the heart of Lagos.",
    industry: "beauty",
    region: "nigeria",
    currency: "₦"
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  const products = [
    { name: "Signature Cut & Style", description: "Precision cut tailored to your face shape, finished with premium styling.", price: "₦15,000", image: "https://images.unsplash.com/photo-1521798604188-0d6595d6d6ae?auto=format&fit=crop&w=800&q=80" },
    { name: "Luxury Balayage", description: "Customized, hand-painted color service for a natural, sun-kissed dimension.", price: "₦45,000", image: "https://images.unsplash.com/photo-1634626857321-deb416dcdb00?auto=format&fit=crop&w=800&q=80" },
    { name: "Deep Repair Treatment", description: "Intensive protein and moisture treatment to restore health and shine.", price: "₦12,500", image: "https://images.unsplash.com/photo-1685590694221-d4c007f76cf3?auto=format&fit=crop&w=800&q=80" },
    { name: "Beard Sculpt & Finish", description: "Detailed beard shaping, hot towel treatment, and nourishing oil finish.", price: "₦8,000", image: "https://images.unsplash.com/photo-1695880036839-2605ac4c01ec?auto=format&fit=crop&w=800&q=80" }
  ];

  const testimonials = [
    { name: "Tunde Williams", role: "Model", text: "The only place in Lagos I trust with my hair. The precision is unmatched." },
    { name: "Sarah Alabi", role: "Creative Director", text: "Adis Saloon is more than a hair appointment; it is a full luxury experience." },
    { name: "David Okoro", role: "Tech Founder", text: "Impeccable service and a very relaxing environment. Highly recommended." },
    { name: "Jessica Eke", role: "Stylist", text: "Masterful coloring. My balayage looks natural and feels so healthy." }
  ];

  const galleryImages = [
    "https://images.unsplash.com/photo-1738068040357-b13ffc2d43a3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1516448435527-e1fd6718fdf0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1690246897734-37a7b09fc9ec?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1677750262722-35704bc51a63?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1574525339177-193cfb19883b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1596942757906-e61797651338?auto=format&fit=crop&w=600&q=80"
  ];

  const stats = [
    { number: "5+", label: "Years of Expertise", icon: Briefcase },
    { number: "98%", label: "Client Satisfaction", icon: Smile },
    { number: "12", label: "Master Stylists", icon: UserPlus }
  ];

  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const { ref: servicesRef, isVisible: servicesVisible } = useScrollReveal();
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollReveal();
  const { ref: galleryRef, isVisible: galleryVisible } = useScrollReveal();
  const { ref: contactRef, isVisible: contactVisible } = useScrollReveal();

  return (
    <div className="relative w-full">
      {/* --- Navigation --- */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#1A1A1A]/95 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3">
            <span className="font-heading text-3xl font-black text-[#C0C0C0] tracking-tighter">AS</span>
            <span className="text-white/40 text-[10px] font-mono tracking-[0.3em] uppercase hidden sm:block">Adis Saloon</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-white/70 hover:text-[#C0C0C0] text-sm font-medium tracking-wide transition-colors uppercase">
                {link.name}
              </a>
            ))}
            <a href="#contact" className="bg-[#C0C0C0] text-black px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-all">
              BOOK NOW
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* --- Mobile Sidebar --- */}
      <div className={`fixed inset-0 z-[60] transition-transform duration-500 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-[#1A1A1A] p-10 flex flex-col shadow-2xl">
          <button className="self-end text-white mb-12" onClick={() => setMenuOpen(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-3xl font-heading text-white border-b border-white/10 pb-4" onClick={() => setMenuOpen(false)}>
                {link.name}
              </a>
            ))}
            <a href="#contact" className="bg-[#C0C0C0] text-black text-center py-4 rounded-xl font-bold mt-4" onClick={() => setMenuOpen(false)}>
              BOOK NOW
            </a>
          </div>
        </div>
      </div>

      {/* --- Hero Section --- */}
      <section id="home" ref={heroRef} className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#C0C0C0]/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-[#C0C0C0]/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h1 className={`font-heading text-6xl md:text-9xl font-bold text-white leading-[0.9] tracking-tighter transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            The Art of Hair, <br/><span className="text-[#C0C0C0]">Redefined.</span>
          </h1>
          <p className={`text-white/60 mt-8 text-xl md:text-2xl max-w-2xl mx-auto transition-all duration-1000 delay-300 ${heroVisible ? 'opacity-100' : 'opacity-0'}`}>
            Step into Adis Saloon—Lagos' sanctuary for impeccable unisex grooming and high-fashion styling.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mt-12 transition-all duration-1000 delay-500 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <a href="#contact" className="bg-[#C0C0C0] text-black px-10 py-5 rounded-full font-black text-lg hover:scale-105 transition-all shadow-xl shadow-[#C0C0C0]/20">
              BOOK A SESSION
            </a>
            <a href="#services" className="border-2 border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
              VIEW SERVICES
            </a>
          </div>
        </div>
      </section>

      {/* --- Divider --- */}
      <div className="py-16 flex items-center gap-6 px-8 max-w-6xl mx-auto">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#C0C0C0]/30 to-transparent" />
        <span className="text-[#C0C0C0] font-mono text-xs tracking-[0.4em] uppercase whitespace-nowrap">Precision • Prestige • Passion</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#C0C0C0]/30 to-transparent" />
      </div>

      {/* --- Services Section --- */}
      <section id="services" ref={servicesRef} className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-white/40 text-sm font-mono tracking-widest uppercase mb-4">Our Services</h2>
              <h3 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight">Crafted for Every <span className="text-[#C0C0C0]">Identity.</span></h3>
            </div>
            <p className="text-white/50 max-w-sm">From precision fades to avant-garde coloring, our master stylists deliver excellence in every strand.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <div 
                key={idx} 
                style={{ transitionDelay: `${idx * 150}ms` }}
                className={`group relative bg-white/5 rounded-3xl overflow-hidden border border-white/5 transition-all duration-700 ${servicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <SafeImage 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-heading font-bold mb-2">{product.name}</h4>
                  <p className="text-white/50 text-sm mb-6 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-[#C0C0C0]">{product.price}</span>
                    <a href="#contact" className="w-10 h-10 rounded-full bg-[#C0C0C0]/10 flex items-center justify-center text-[#C0C0C0] group-hover:bg-[#C0C0C0] group-hover:text-black transition-all">
                      <ChevronRight size={20} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section id="about" ref={aboutRef} className="py-32 bg-[#1A1A1A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className={`relative h-[600px] rounded-3xl overflow-hidden transition-all duration-1000 ${aboutVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <SafeImage 
              src="https://images.unsplash.com/photo-1530132174558-4541234246d6?auto=format&fit=crop&w=800&q=80" 
              alt="Artistry" 
              fill 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#C0C0C0]/10 mix-blend-overlay" />
          </div>
          <div className={`transition-all duration-1000 delay-300 ${aboutVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <h2 className="text-[#C0C0C0] text-sm font-mono tracking-widest uppercase mb-6">Our Philosophy</h2>
            <h3 className="text-5xl md:text-6xl font-heading font-bold mb-8 leading-tight">Where Hair is the <br/>Ultimate Accessory.</h3>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              At Adis Saloon, we believe hair is a direct expression of your persona. We combine meticulous technique with premium international products to ensure every client leaves feeling confident and refined. We are not just a salon; we are a styling destination.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-white/10">
              {stats.map((stat, i) => (
                <div key={i} className="text-center sm:text-left">
                  <stat.icon className="text-[#C0C0C0] mb-3 w-8 h-8 mx-auto sm:mx-0" />
                  <p className="text-3xl font-heading font-bold">{stat.number}</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Gallery Section --- */}
      <section id="gallery" ref={galleryRef} className="py-24 bg-black/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-heading font-bold mb-4">The <span className="text-[#C0C0C0]">Gallery</span></h2>
            <p className="text-white/50 tracking-widest uppercase text-sm font-mono">Fresh Cuts & Style Transformations</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {galleryImages.map((img, idx) => (
              <div 
                key={idx} 
                className={`group relative aspect-[4/5] rounded-3xl overflow-hidden transition-all duration-1000 ${galleryVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <SafeImage 
                  src={img} 
                  alt="Style transformation" 
                  fill 
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-24 overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <h3 className="text-3xl font-heading font-bold italic text-center">"Impeccable artistry meets ultimate luxury."</h3>
        </div>
        <div className="flex gap-6 animate-slide-left w-[200%]">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="w-80 md:w-[450px] shrink-0 bg-white/5 p-10 rounded-[40px] border border-white/10 backdrop-blur-sm">
              <div className="flex text-[#C0C0C0] mb-6 gap-1">
                {[1,2,3,4,5].map(n => <Star key={n} fill="currentColor" size={14} />)}
              </div>
              <p className="text-white/80 text-lg leading-relaxed mb-8 font-light tracking-wide">"{t.text}"</p>
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <div className="w-12 h-12 rounded-full bg-[#C0C0C0]/20 flex items-center justify-center text-[#C0C0C0] font-black border border-[#C0C0C0]/30">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white font-heading text-xl">{t.name}</h4>
                  <p className="text-[#C0C0C0]/60 text-xs uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" ref={contactRef} className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div className={`transition-all duration-1000 ${contactVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              <h2 className="text-[#C0C0C0] text-sm font-mono tracking-widest uppercase mb-6">Reserve Your Experience</h2>
              <h3 className="text-5xl md:text-7xl font-heading font-bold mb-8 leading-tight">Step into the Chair <br/>of <span className="text-[#C0C0C0]">Prestige.</span></h3>
              
              <div className="space-y-8 mt-12">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-[#C0C0C0] group-hover:bg-[#C0C0C0] group-hover:text-black transition-all">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Our Location</p>
                    <p className="text-white text-lg">45b Lekki Phase 1, Lagos, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-[#C0C0C0] group-hover:bg-[#C0C0C0] group-hover:text-black transition-all">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Book by Phone</p>
                    <p className="text-white text-lg">+234 801 234 5678</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-[#C0C0C0] group-hover:bg-[#C0C0C0] group-hover:text-black transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Support Email</p>
                    <p className="text-white text-lg">hello@adissaloon.ng</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`bg-white/5 p-8 md:p-12 rounded-[40px] border border-white/10 relative transition-all duration-1000 delay-300 ${contactVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              {formSubmitted ? (
                <div className="text-center py-20 animate-fadeIn">
                  <div className="w-20 h-20 bg-[#C0C0C0] text-black rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <Award size={40} />
                  </div>
                  <h4 className="text-3xl font-heading font-bold mb-4">Session Requested!</h4>
                  <p className="text-white/60">We will reach out shortly to confirm your masterpiece session.</p>
                  <button onClick={() => setFormSubmitted(false)} className="mt-8 text-[#C0C0C0] underline font-mono text-sm tracking-widest">SEND ANOTHER REQUEST</button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-white/40 text-[10px] uppercase tracking-[0.2em] ml-2">Full Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#C0C0C0] transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-white/40 text-[10px] uppercase tracking-[0.2em] ml-2">Email Address</label>
                      <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#C0C0C0] transition-colors" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/40 text-[10px] uppercase tracking-[0.2em] ml-2">Phone Number</label>
                    <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#C0C0C0] transition-colors" placeholder="+234..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/40 text-[10px] uppercase tracking-[0.2em] ml-2">Desired Service</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white/50 focus:outline-none focus:border-[#C0C0C0] transition-colors appearance-none">
                      <option className="bg-[#1A1A1A]">Signature Cut</option>
                      <option className="bg-[#1A1A1A]">Luxury Balayage</option>
                      <option className="bg-[#1A1A1A]">Deep Repair</option>
                      <option className="bg-[#1A1A1A]">Beard Sculpt</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/40 text-[10px] uppercase tracking-[0.2em] ml-2">Message (Optional)</label>
                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-[#C0C0C0] transition-colors" placeholder="Any specific requirements..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-[#C0C0C0] text-black font-black py-5 rounded-2xl hover:brightness-110 transition-all text-lg shadow-lg shadow-[#C0C0C0]/10 flex items-center justify-center gap-3">
                    CONFIRM BOOKING <ArrowRight size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-black pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <span className="font-heading text-4xl font-black text-[#C0C0C0] tracking-tighter">AS</span>
              <p className="text-white/40 mt-6 max-w-sm leading-relaxed">
                Precision meets prestige. Adis Saloon is your premier destination for high-end unisex hair artistry in the heart of Lagos.
              </p>
              <div className="flex gap-4 mt-8">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#C0C0C0] hover:border-[#C0C0C0] transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#C0C0C0] hover:border-[#C0C0C0] transition-all">
                  <Smile size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-heading text-xl font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Book Now</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-xl font-bold mb-6">Experience</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li className="flex justify-between"><span>Mon - Sat</span> <span>9AM - 8PM</span></li>
                <li className="flex justify-between"><span>Sunday</span> <span>12PM - 6PM</span></li>
                <li className="pt-4 text-[#C0C0C0] font-medium italic">Quality Wey Go Loud</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono tracking-[0.3em] text-white/20 uppercase">
            <p>© {new Date().getFullYear()} Adis Saloon. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Artistry</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}