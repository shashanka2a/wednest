'use client';

import React, { useState, useMemo } from 'react';
import { Menu, Search, MapPin, ChevronDown, Camera, Utensils, Home as HomeIcon, Phone, Instagram, Facebook, Twitter, Mail, IndianRupee, BadgeCheck, Bot, Wand2, X, ArrowRight, Check, User, Loader2, Plus, Building2, Wallet, Heart, FileText, Settings, LogOut, Sparkles } from 'lucide-react';
import { Logo } from '../components/Logo';
import { VendorCard } from '../components/VendorCard';
import { Vendor, VendorCategory, BudgetPlan, GeminiStatus } from '../types';
import { generateBudgetPlan } from './actions';

// --- DATA GENERATION & CONSTANTS ---

const CITIES = [
  { name: 'Nizamabad', image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=600&h=400', label: 'Historical Forts' },
  { name: 'Warangal', image: 'https://images.unsplash.com/photo-1598979339463-b1d5f36e4f9b?auto=format&fit=crop&q=80&w=600&h=400', label: 'Cultural Capital' },
  { name: 'Karimnagar', image: 'https://images.unsplash.com/photo-1626544827763-d516dce335ca?auto=format&fit=crop&q=80&w=600&h=400', label: 'City of Granites' }, 
  { name: 'Kamareddy', image: 'https://images.unsplash.com/photo-1582560475093-4531852d4dc8?auto=format&fit=crop&q=80&w=600&h=400', label: 'Heritage & Agriculture' },
];

const CATEGORIES = [
  { name: 'Venue', icon: HomeIcon, color: 'text-orange-600', bg: 'bg-orange-100', keywords: ['Banquet', 'Hall', 'Resort', 'Palace', 'Garden'] },
  { name: 'Photography', icon: Camera, color: 'text-blue-600', bg: 'bg-blue-100', keywords: ['Studio', 'Captures', 'Films', 'Lens', 'Moments'] },
  { name: 'Makeup', icon: Wand2, color: 'text-rose-600', bg: 'bg-rose-100', keywords: ['Makeover', 'Artistry', 'Glamour', 'Beauty', 'Looks'] },
  { name: 'Decor', icon: IndianRupee, color: 'text-yellow-600', bg: 'bg-yellow-100', keywords: ['Events', 'Decor', 'Designs', 'Creations', 'Styling'] },
];

// Helper to generate consistent mock data
const generateVendors = (): Vendor[] => {
  const vendors: Vendor[] = [];
  const images = {
    Venue: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1561582239-014ae9598285?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800'
    ],
    Photography: [
      'https://images.unsplash.com/photo-1606103920295-9a091573f160?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1520854221250-7c9377d359ce?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800'
    ],
    Makeup: [
      'https://images.unsplash.com/photo-1487412947132-26c5c112a118?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512288094938-07aa22149e32?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&q=80&w=800'
    ],
    Decor: [
      'https://images.unsplash.com/photo-1519225421980-715cb0202128?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1478146896981-b80c463e4381?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1530103862676-de3c9a59aa38?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&q=80&w=800'
    ]
  };

  let idCounter = 1;

  CITIES.forEach(city => {
    CATEGORIES.forEach(cat => {
      // 5 vendors per category per city
      for (let i = 0; i < 5; i++) {
        const keyword = cat.keywords[i] || cat.keywords[0];
        const basePrice = cat.name === 'Venue' ? 50000 : cat.name === 'Photography' ? 25000 : cat.name === 'Makeup' ? 15000 : 30000;
        
        vendors.push({
          id: String(idCounter++),
          name: `${city.name} ${keyword} ${i % 2 === 0 ? 'Royale' : 'Elite'}`,
          category: cat.name as VendorCategory,
          city: city.name,
          rating: 4.0 + Number((Math.random() * 1.0).toFixed(1)),
          reviewCount: Math.floor(Math.random() * 200) + 10,
          priceStart: basePrice + (Math.floor(Math.random() * 20) * 1000),
          imageUrl: images[cat.name as keyof typeof images][i % 4],
          verified: Math.random() > 0.4
        });
      }
    });
  });

  return vendors;
};

const ALL_VENDORS = generateVendors();

// --- COMPONENTS ---

const Header = ({ 
  setMobileMenuOpen, 
  mobileMenuOpen,
  onNavigateHome,
  currentView,
  onNavigateAI,
  onNavigateAbout,
  onNavigateAccount
}: any) => (
  <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-sm transition-all duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 md:h-20 items-center">
        <div onClick={onNavigateHome} className="cursor-pointer">
          <Logo />
        </div>
        
        {/* Desktop Nav - Centered */}
        <div className="hidden md:flex items-center space-x-1">
          <button 
            onClick={onNavigateHome} 
            className={`px-4 py-2 rounded-full font-medium transition-colors hover:bg-rose-50 ${currentView === 'home' ? 'text-rose-600 bg-rose-50' : 'text-gray-600'}`}
          >
            Home
          </button>
          
          <button 
            onClick={onNavigateAI}
            className={`px-4 py-2 rounded-full font-medium transition-colors hover:bg-rose-50 flex items-center gap-1.5 hover:scale-105 ${currentView === 'ai' ? 'text-rose-600 bg-rose-50' : 'text-gray-600 hover:text-rose-600'}`}
          >
            <Wand2 size={16} /> Plan with AI
          </button>

          <button 
            onClick={onNavigateAbout}
            className={`px-4 py-2 rounded-full font-medium transition-colors hover:bg-rose-50 ${currentView === 'about' ? 'text-rose-600 bg-rose-50' : 'text-gray-600'}`}
          >
            About
          </button>
        </div>

        {/* Desktop Actions - Right Aligned (Clearer UX) */}
        <div className="hidden md:flex items-center gap-6">
          <a 
             href="#"
             className="text-gray-500 font-medium text-sm hover:text-rose-600 transition-colors hidden lg:block hover:translate-x-1 duration-200"
          >
            List your Business
          </a>
          <div className="h-6 w-px bg-gray-200 hidden lg:block"></div>
          <button 
            onClick={onNavigateAccount}
            className="bg-rose-500 text-white px-6 py-2.5 rounded-full font-medium hover:bg-rose-600 transition shadow-lg shadow-rose-200/50 hover:scale-105 active:scale-95"
          >
            Sign In
          </button>
        </div>

        {/* Mobile: Menu Toggle */}
        <div className="md:hidden">
           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600 p-2">
             {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
           </button>
        </div>
      </div>
    </div>
    
    {/* Mobile Menu Drawer */}
    {mobileMenuOpen && (
        <div 
          className="md:hidden bg-white border-t border-gray-100 overflow-hidden absolute w-full z-50 shadow-xl left-0 top-16 animate-in slide-in-from-top-2 duration-300"
        >
          <div className="p-6 space-y-2">
            <button onClick={() => { onNavigateHome(); setMobileMenuOpen(false); }} className="w-full text-left text-gray-800 font-medium py-3 border-b border-gray-50">Home</button>
            <button onClick={() => { onNavigateAI(); setMobileMenuOpen(false); }} className="w-full text-left text-rose-600 font-bold py-3 border-b border-gray-50 flex items-center gap-2">
              <Wand2 size={18} /> Plan with AI
            </button>
            <button onClick={() => { onNavigateAbout(); setMobileMenuOpen(false); }} className="w-full text-left text-gray-600 font-medium py-3 border-b border-gray-50">About WedNest</button>
            
            <div className="pt-4 space-y-3">
              <button onClick={() => { onNavigateAccount(); setMobileMenuOpen(false); }} className="w-full bg-rose-500 text-white px-4 py-3 rounded-xl font-medium shadow-md">Sign In / Sign Up</button>
              <button className="w-full text-center text-gray-500 text-sm font-medium py-2">Vendor? List your business</button>
            </div>
          </div>
        </div>
    )}
  </nav>
);

const PopularCities = ({ onCityClick }: { onCityClick: (city: string) => void }) => (
  <section className="py-12 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Popular Cities</h2>
          <p className="text-gray-600 mt-2">Serving Tier-2 and Tier-3 cities across Telangana</p>
        </div>
        <button 
          onClick={() => onCityClick('')} 
          className="text-rose-600 font-medium hover:text-rose-700 flex items-center gap-1 hover:translate-x-1 transition-transform"
        >
          View all cities <ArrowRight size={16} />
        </button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 snap-x hide-scrollbar px-1">
        {CITIES.map((city) => (
          <div 
            key={city.name}
            className="snap-start shrink-0 w-72 h-48 relative rounded-xl overflow-hidden cursor-pointer group shadow-md hover:shadow-xl hover:-translate-y-1 hover:scale-[1.03] transition-all duration-300 active:scale-95"
            onClick={() => onCityClick(city.name)}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
            <img src={city.image} alt={city.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute bottom-4 left-4 z-20">
              <h3 className="text-white font-bold text-xl drop-shadow-sm">{city.name}</h3>
              <p className="text-white/90 text-xs drop-shadow-sm">{city.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- AI PLANNER VIEW ---
const AIPlannerView = () => {
  const [city, setCity] = useState('');
  const [budget, setBudget] = useState('');
  const [guests, setGuests] = useState('');
  const [status, setStatus] = useState<GeminiStatus>('idle');
  const [plan, setPlan] = useState<BudgetPlan | null>(null);
  
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const result = await generateBudgetPlan(city, budget, guests);
      setPlan(result);
      setStatus('success');
    } catch (error) {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setPlan(null);
    setCity('');
    setBudget('');
    setGuests('');
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#F9F8F6] relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-rose-200/20 rounded-full blur-[100px]" />
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-100/30 rounded-full blur-[80px]" />
      </div>

      {status === 'idle' || status === 'loading' ? (
        <div className="w-full max-w-4xl relative z-10 animate-in fade-in zoom-in duration-500">
           <div 
             className="text-center mb-10"
           >
             <h2 className="text-5xl md:text-6xl font-sans font-extrabold text-gray-900 mb-4 tracking-tighter">Plan your dream wedding</h2>
             <p className="text-gray-500 text-lg md:text-xl font-light max-w-lg mx-auto">Instant budget breakdowns tailored for Indian Tier-2 cities.</p>
           </div>

           {/* Glassmorphic Card */}
           <div 
             className="bg-white/70 backdrop-blur-xl border border-white/60 p-6 md:p-8 rounded-[2rem] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] mx-auto max-w-2xl transition-all"
           >
             <form onSubmit={handleGenerate} className="space-y-5">
               <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">Destination City</label>
                    <div className="relative group">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors" size={20} />
                      <input 
                        required 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Warangal, Nizamabad" 
                        className="w-full pl-12 pr-4 py-4 bg-gray-50/80 hover:bg-white focus:bg-white rounded-2xl outline-none text-gray-800 font-medium placeholder:text-gray-400 border border-transparent focus:border-rose-200 transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">Guest List</label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors" size={20} />
                        <input 
                          required 
                          type="number"
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          placeholder="e.g. 500" 
                          className="w-full pl-12 pr-4 py-4 bg-gray-50/80 hover:bg-white focus:bg-white rounded-2xl outline-none text-gray-800 font-medium placeholder:text-gray-400 border border-transparent focus:border-rose-200 transition-all shadow-inner"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">Total Budget</label>
                      <div className="relative group">
                        <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors" size={20} />
                        <input 
                          required 
                          type="number"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          placeholder="e.g. 1000000" 
                          className="w-full pl-12 pr-4 py-4 bg-gray-50/80 hover:bg-white focus:bg-white rounded-2xl outline-none text-gray-800 font-medium placeholder:text-gray-400 border border-transparent focus:border-rose-200 transition-all shadow-inner"
                        />
                      </div>
                    </div>
                  </div>
               </div>
               
               <div className="pt-2">
                <button 
                  disabled={status === 'loading'}
                  type="submit"
                  className={`w-full py-4 rounded-2xl font-bold text-lg text-white shadow-lg transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 ${
                    status === 'loading' 
                    ? 'bg-gray-300 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-rose-400 to-rose-500 hover:from-rose-500 hover:to-rose-600 shadow-rose-200'
                  }`}
                >
                  {status === 'loading' ? <Loader2 className="animate-spin" /> : <Wand2 className="fill-white/20" />}
                  {status === 'loading' ? 'Generating Plan...' : 'Generate Plan'}
                </button>
               </div>
             </form>
           </div>
        </div>
      ) : (
        <div className="w-full max-w-3xl px-4 py-8 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-[2rem] p-8 md:p-10 shadow-xl">
             <div className="mb-8 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                  <Bot size={24} className="text-rose-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-gray-900">
                    Your Wedding Plan for {city}
                  </h3>
                  <p className="text-gray-500">Based on {guests} guests & ₹{parseInt(budget).toLocaleString()} budget</p>
                </div>
             </div>

             <div className="space-y-8">
                 {status === 'error' ? (
                   <div className="text-red-500 bg-red-50 p-6 rounded-2xl text-center">
                     <p className="font-medium">Something went wrong.</p>
                     <button onClick={handleReset} className="mt-2 text-rose-600 underline">Try Again</button>
                   </div>
                 ) : (
                   <>
                     <div className="p-6 bg-rose-50/50 rounded-2xl border border-rose-100">
                       <p className="text-gray-700 leading-relaxed text-lg italic font-serif">"{plan?.summary}"</p>
                     </div>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {plan?.allocation.map((item, idx) => (
                          <div 
                            key={idx}
                            className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow animate-in fade-in slide-in-from-bottom-2 duration-500"
                            style={{ animationDelay: `${idx * 100}ms` }}
                          >
                             <div className="flex justify-between items-start mb-3">
                               <span className="font-bold text-gray-800 text-lg">{item.category}</span>
                               <span className="font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full text-sm">{item.amount}</span>
                             </div>
                             <p className="text-sm text-gray-500 flex gap-2">
                               <span className="shrink-0 text-rose-400">💡</span> {item.tips}
                             </p>
                          </div>
                        ))}
                     </div>

                     <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-gray-100">
                        <button onClick={handleReset} className="w-full sm:w-auto flex items-center justify-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium bg-white border border-gray-200 px-6 py-3 rounded-xl hover:bg-gray-50">
                           <Plus size={18} /> New Plan
                        </button>
                        <div className="flex-1"></div>
                        <button className="w-full sm:w-auto bg-gray-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-black transition shadow-lg hover:scale-105 active:scale-95">
                          Save & Find Vendors
                        </button>
                     </div>
                   </>
                 )}
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

// --- ABOUT VIEW ---
const AboutView = () => (
  <div className="min-h-screen bg-white">
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center animate-in fade-in zoom-in duration-500">
       <span className="text-rose-500 font-bold tracking-wider text-sm uppercase mb-4 block">Our Mission</span>
       <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-8">Democratizing Dream Weddings</h1>
       <p className="text-xl text-gray-600 leading-relaxed mb-12">
         WedNest was born from a simple observation: Wedding planning in Tier-2 and Tier-3 cities is chaotic, unorganized, and opaque. We are building the digital infrastructure to connect heritage and heartland India with world-class celebration standards.
       </p>
       <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="p-6 bg-gray-50 rounded-2xl">
            <Building2 className="w-8 h-8 text-rose-500 mb-4" />
            <h3 className="font-bold text-xl mb-2">Local First</h3>
            <p className="text-gray-600">We prioritize local vendors in cities like Warangal, Nizamabad, and Karimnagar.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl">
            <BadgeCheck className="w-8 h-8 text-rose-500 mb-4" />
            <h3 className="font-bold text-xl mb-2">Verified Trust</h3>
            <p className="text-gray-600">Every vendor on our platform undergoes a physical verification process.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl">
            <Bot className="w-8 h-8 text-rose-500 mb-4" />
            <h3 className="font-bold text-xl mb-2">Tech Enabled</h3>
            <p className="text-gray-600">Using AI to help families budget better and find exactly what they need.</p>
          </div>
       </div>
    </div>
  </div>
);

// --- ACCOUNT VIEW ---
const AccountView = () => (
  <div className="min-h-screen bg-gray-50 pb-20 animate-in fade-in slide-in-from-right duration-300">
    <div className="bg-white border-b border-gray-100 pt-10 pb-6 px-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-400 to-orange-400 p-0.5">
           <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
             <User size={32} className="text-gray-400" />
           </div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Guest User</h2>
          <p className="text-gray-500 text-sm">Sign in to save your plans</p>
        </div>
      </div>
      <div className="flex gap-3">
         <button className="flex-1 bg-rose-500 text-white font-medium py-2 rounded-lg text-sm shadow-sm shadow-rose-200">Log In</button>
         <button className="flex-1 bg-white border border-gray-200 text-gray-700 font-medium py-2 rounded-lg text-sm">Sign Up</button>
      </div>
    </div>

    <div className="p-4 space-y-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-50 font-semibold text-gray-800 text-sm uppercase tracking-wide">My Planning</div>
        <button className="w-full text-left px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50">
           <div className="flex items-center gap-3">
             <Heart size={18} className="text-rose-500" />
             <span className="text-gray-700 font-medium">Shortlisted Vendors</span>
           </div>
           <ArrowRight size={16} className="text-gray-300" />
        </button>
        <button className="w-full text-left px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
           <div className="flex items-center gap-3">
             <FileText size={18} className="text-blue-500" />
             <span className="text-gray-700 font-medium">My Budget Plans</span>
           </div>
           <ArrowRight size={16} className="text-gray-300" />
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-50 font-semibold text-gray-800 text-sm uppercase tracking-wide">Settings</div>
        <button className="w-full text-left px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50">
           <div className="flex items-center gap-3">
             <Settings size={18} className="text-gray-500" />
             <span className="text-gray-700 font-medium">App Settings</span>
           </div>
           <ArrowRight size={16} className="text-gray-300" />
        </button>
        <button className="w-full text-left px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
           <div className="flex items-center gap-3">
             <LogOut size={18} className="text-gray-500" />
             <span className="text-gray-700 font-medium">Log Out</span>
           </div>
        </button>
      </div>
      
      <div className="text-center mt-8">
        <p className="text-xs text-gray-400">WedNest v1.0.0</p>
      </div>
    </div>
  </div>
);

// --- BROWSE VIEW COMPONENT ---

interface BrowseViewProps {
  onBack: () => void;
  initialSearch?: string;
  initialCity?: string;
  initialCategory?: string;
}

const BrowseView = ({ onBack, initialSearch = '', initialCity = '', initialCategory = '' }: BrowseViewProps) => {
  const [searchText, setSearchText] = useState(initialSearch);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  // Update selected city if initialCity changes
  React.useEffect(() => {
    if (initialCity) setSelectedCity(initialCity);
  }, [initialCity]);

  // Filter Logic
  const filteredVendors = useMemo(() => {
    return ALL_VENDORS.filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchText.toLowerCase()) || 
                            vendor.category.toLowerCase().includes(searchText.toLowerCase());
      const matchesCity = selectedCity ? vendor.city === selectedCity : true;
      const matchesCategory = selectedCategory ? vendor.category === selectedCategory : true;
      return matchesSearch && matchesCity && matchesCategory;
    });
  }, [searchText, selectedCity, selectedCategory]);

  return (
    <div className="bg-gray-50 min-h-screen pb-10">
      {/* Search Header */}
      <div 
        className="bg-[#482822] py-8 md:py-14 px-4 sm:px-6 lg:px-8 shadow-lg relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-sans leading-tight">Find Your Perfect <br className="md:hidden" /> Wedding Vendor</h1>
          
          {/* Search Bar */}
          <div 
            className="bg-white p-1.5 rounded-xl shadow-2xl flex flex-col md:flex-row gap-1 transform transition-transform"
          >
            <div className="flex-[2] relative bg-white rounded-lg md:rounded-l-lg md:rounded-r-none overflow-hidden group transition-colors border-b md:border-b-0 md:border-r border-gray-100">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search by name or category..." 
                className="w-full pl-12 pr-4 py-3 md:py-4 bg-transparent outline-none text-gray-700 placeholder:text-gray-400 font-medium"
              />
              {searchText && (
                <button onClick={() => setSearchText('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="flex-1 relative border-b md:border-b-0 md:border-r border-gray-100 bg-white">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select 
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full pl-12 pr-10 py-3 md:py-4 outline-none text-gray-700 bg-transparent appearance-none cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <option value="">All Cities</option>
                {CITIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            </div>

            <div className="flex-1 relative bg-white md:rounded-r-xl">
              <Utensils className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-12 pr-10 py-3 md:py-4 outline-none text-gray-700 bg-transparent appearance-none cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills - Interactive */}
      <div className="sticky top-16 md:top-20 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm py-3 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto hide-scrollbar px-1 py-1">
             {CATEGORIES.map(cat => (
               <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(selectedCategory === cat.name ? '' : cat.name)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap border transition-all flex items-center gap-2 hover:scale-105 active:scale-95 ${
                    selectedCategory === cat.name 
                      ? 'bg-rose-600 text-white border-rose-600 shadow-md' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-rose-300'
                  }`}
               >
                 {selectedCategory === cat.name && <Check size={14} />}
                 {cat.name}
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* Embed Popular Cities here if no filters active */}
      {!searchText && !selectedCity && !selectedCategory && (
        <PopularCities onCityClick={(city) => setSelectedCity(city)} />
      )}

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-xl md:text-2xl text-gray-900">
            {filteredVendors.length} Result{filteredVendors.length !== 1 ? 's' : ''} Found
            {selectedCity && <span className="text-gray-500 font-normal text-base md:text-lg ml-2">in {selectedCity}</span>}
          </h2>
          {/* Simplified Sort (Visual Only for now) */}
          <select className="bg-transparent text-sm font-medium text-gray-600 outline-none cursor-pointer hover:text-rose-600">
            <option>Recommended</option>
            <option>Price: Low to High</option>
            <option>Rating: High to Low</option>
          </select>
        </div>

        {filteredVendors.length > 0 ? (
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700"
          >
            {filteredVendors.map(vendor => (
              <div key={vendor.id}>
                <VendorCard vendor={vendor} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-400 w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">No vendors found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search query.</p>
            <button 
              onClick={() => { setSearchText(''); setSelectedCity(''); setSelectedCategory(''); }}
              className="mt-6 text-rose-600 font-semibold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function HomePage() {
  const [currentView, setCurrentView] = useState<'home' | 'ai' | 'about' | 'account' | 'browse'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [browseFilters, setBrowseFilters] = useState<{ search?: string; city?: string; category?: string }>({});

  const handleNavigateHome = () => {
    setCurrentView('home');
    setBrowseFilters({});
  };

  const handleNavigateAI = () => {
    setCurrentView('ai');
  };

  const handleNavigateAbout = () => {
    setCurrentView('about');
  };

  const handleNavigateAccount = () => {
    setCurrentView('account');
  };

  const handleCityClick = (city: string) => {
    setCurrentView('browse');
    setBrowseFilters({ city });
  };

  const handleCategoryClick = (category: string) => {
    setCurrentView('browse');
    setBrowseFilters({ category });
  };

  const handleSearch = (search: string) => {
    setCurrentView('browse');
    setBrowseFilters({ search });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        setMobileMenuOpen={setMobileMenuOpen}
        mobileMenuOpen={mobileMenuOpen}
        onNavigateHome={handleNavigateHome}
        currentView={currentView}
        onNavigateAI={handleNavigateAI}
        onNavigateAbout={handleNavigateAbout}
        onNavigateAccount={handleNavigateAccount}
      />

      {currentView === 'home' && (
        <div className="min-h-screen">
          {/* Hero Section */}
          <section className="relative bg-gradient-to-br from-rose-50 via-white to-orange-50 py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl -ml-48 -mb-48"></div>
            
            <div className="max-w-7xl mx-auto relative z-10 text-center">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                Your Dream Wedding,<br />Within Budget
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto">
                The premier wedding vendor marketplace for Tier-2 and Tier-3 cities in India
              </p>
              
              {/* Search Bar */}
              <div className="max-w-3xl mx-auto bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search vendors..."
                    className="w-full pl-12 pr-4 py-4 rounded-xl outline-none text-gray-700"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSearch(e.currentTarget.value);
                      }
                    }}
                  />
                </div>
                <button
                  onClick={() => handleSearch('')}
                  className="bg-rose-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-rose-600 transition shadow-lg"
                >
                  Search
                </button>
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap justify-center gap-3 mt-8">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.name}
                    onClick={() => handleCategoryClick(cat.name)}
                    className={`px-6 py-3 rounded-full font-semibold transition-all flex items-center gap-2 ${
                      cat.bg + ' ' + cat.color + ' hover:scale-105'
                    }`}
                  >
                    <cat.icon size={20} />
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <PopularCities onCityClick={handleCityClick} />
        </div>
      )}

      {currentView === 'ai' && <AIPlannerView />}
      {currentView === 'about' && <AboutView />}
      {currentView === 'account' && <AccountView />}
      {currentView === 'browse' && (
        <BrowseView
          onBack={handleNavigateHome}
          initialSearch={browseFilters.search}
          initialCity={browseFilters.city}
          initialCategory={browseFilters.category}
        />
      )}
    </div>
  );
}