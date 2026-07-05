import React, { useState } from 'react';

export default function LandingPage() {
  const [days, setDays] = useState(7);
  const [style, setStyle] = useState('moderate'); // backpacker, moderate, luxury
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simple simulator costs in INR
  const costPerDay = {
    backpacker: 1200,  // Hostels, Sleeper Trains, Street Food
    moderate: 4000,    // 3-Star Hotels, AC Train/Cab, Dhabas & Cafes
    luxury: 12500      // Heritage Resorts, Flights, Fine Dining
  };

  const optimizationSavings = {
    backpacker: 300,   // stays, local transit
    moderate: 1000,    // route stops optimizations
    luxury: 3000       // Group booking deals, cab pooling
  };

  const calculatedTotal = days * costPerDay[style];
  const calculatedSavings = days * optimizationSavings[style];
  const calculatedPercentage = style === 'backpacker' ? 70 : style === 'moderate' ? 68 : 65;

  // Mock Active Trip Board values bound to React state
  const tripConfig = {
    backpacker: {
      title: 'Himachal Backpacking Quest',
      subtitle: `Delhi ➔ Manali ➔ Kasol • 2 Friends`,
      badge: 'BACKPACKER',
      milestone1: {
        name: 'Delhi ISBT Kashmere Gate',
        desc: 'HRTC Ordinary Sleeper Bus • Day 1',
        cost: Math.floor(calculatedTotal * 0.15)
      },
      milestone2: {
        name: 'Old Manali Riverview Hostel',
        desc: `${days - 3} Nights • Shared Dorm Bed`,
        cost: Math.floor(calculatedTotal * 0.35),
        originalCost: Math.floor(calculatedTotal * 0.45)
      },
      transitPercent: 25,
      staysPercent: 40,
      foodPercent: 35
    },
    moderate: {
      title: 'Rajasthan Royal Adventure',
      subtitle: `Delhi ➔ Jaipur ➔ Udaipur • 4 Friends`,
      badge: 'OPTIMIZED',
      milestone1: {
        name: 'Delhi Airport (DEL) Terminal 3',
        desc: 'Outstation Cab (Innova) • Day 1',
        cost: Math.floor(calculatedTotal * 0.15)
      },
      milestone2: {
        name: 'Hawa Mahal Heritage Hotel',
        desc: `${days - 4 > 0 ? days - 4 : 3} Nights • Room Shared`,
        cost: Math.floor(calculatedTotal * 0.35),
        originalCost: Math.floor(calculatedTotal * 0.48)
      },
      transitPercent: 30,
      staysPercent: 50,
      foodPercent: 20
    },
    luxury: {
      title: 'Goan Beach Escapade',
      subtitle: `Mumbai ➔ North Goa ➔ South Goa • 2 Friends`,
      badge: 'PREMIUM',
      milestone1: {
        name: 'Mumbai Airport (BOM) Terminal 2',
        desc: 'Indigo Direct Flight • Day 1',
        cost: Math.floor(calculatedTotal * 0.25)
      },
      milestone2: {
        name: 'Taj Exotica Resort & Spa',
        desc: `${days - 4 > 0 ? days - 4 : 3} Nights • Luxury Suite Stay`,
        cost: Math.floor(calculatedTotal * 0.45),
        originalCost: Math.floor(calculatedTotal * 0.58)
      },
      transitPercent: 40,
      staysPercent: 45,
      foodPercent: 15
    }
  };

  const currentTrip = tripConfig[style];

  return (
    <div className="min-h-screen bg-[#070e1d] text-slate-200 font-sans selection:bg-[#FF5E36] selection:text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-[#070e1d]/85 backdrop-blur-md border-b border-white/10 w-full transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-[#FF5E36] flex items-center justify-center text-white shadow-md shadow-[#FF5E36]/20 transition-transform duration-300 group-hover:rotate-12">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                </svg>
              </div>
              <span className="text-xl font-black tracking-tight text-white group-hover:text-[#FF5E36] transition-colors duration-200">
                Budget<span className="text-[#FF5E36]">Trail</span>
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-wider">
              <a href="#features" className="text-slate-300 hover:text-[#FF5E36] transition-colors duration-200 py-2">Smart Features</a>
              <a href="#simulator" className="text-slate-300 hover:text-[#FF5E36] transition-colors duration-200 py-2">Rupee Simulator</a>
              <a href="#why-us" className="text-slate-300 hover:text-[#FF5E36] transition-colors duration-200 py-2">Why BudgetTrail</a>
              <a href="#about" className="text-slate-300 hover:text-[#FF5E36] transition-colors duration-200 py-2">About</a>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center space-x-4">
              <a href="/login" className="text-slate-300 font-bold hover:text-[#FF5E36] transition-colors duration-200 text-sm">Log In</a>
              <a href="/signup" className="hover-lift inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#FF5E36] text-white font-bold text-xs shadow-lg shadow-[#FF5E36]/25 hover:bg-[#E04620] transition-all duration-200 uppercase tracking-wider">
                Start Free Trail
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-300 hover:text-[#FF5E36] focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#070e1d] border-b border-white/10 px-4 pt-2 pb-6 space-y-3">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/5">Smart Features</a>
            <a href="#simulator" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/5">Rupee Simulator</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/5">Why BudgetTrail</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/5">About</a>
            <div className="pt-4 border-t border-white/10 flex flex-col space-y-3">
              <a href="/login" className="text-center py-2 font-semibold text-sm">Log In</a>
              <a href="/signup" className="text-center py-2.5 rounded-lg bg-[#FF5E36] text-white font-semibold text-sm">Start Free Trail</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section 
        className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32"
        style={{
          backgroundImage: "linear-gradient(to right, #070e1d 0%, #070e1d 42%, rgba(7, 14, 29, 0.8) 75%, rgba(7, 14, 29, 0.3) 100%), url('/landing_bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Colorful glows */}
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-[#FFC300]/10 blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] rounded-full bg-[#FF5E36]/5 blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            {/* Hero text */}
            <div className="text-center lg:text-left lg:col-span-6 space-y-6">
              
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5E36] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5E36]"></span>
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500 font-sans">Happy Indian Travel Planner 🇮🇳</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Plan Smarter.<br />
                Travel Happier.<br />
                Stay Within <span className="text-[#FF5E36]">Budget.</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                BudgetTrail is the ultimate platform for cost-conscious Indian adventurers. Design multi-stop itineraries, instantly generate train, bus, and cab estimates, and split group expenses seamlessly.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                <a href="/signup" className="hover-lift px-8 py-4 rounded-2xl bg-[#FF5E36] text-white font-black text-sm shadow-xl shadow-[#FF5E36]/20 hover:bg-[#E04620] transition-all duration-200 text-center uppercase tracking-wide">
                  Plan Your Trip For Free
                </a>
                <a href="#simulator" className="hover-lift px-8 py-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-300 font-bold text-sm hover:bg-teal-500/20 transition-all duration-200 text-center flex items-center justify-center gap-2 uppercase tracking-wide">
                  <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 8h6m-6 2h6m-6 2h6M3 10a7 7 0 1114 0 7 7 0 01-14 0z" />
                  </svg>
                  Simulate Rupee Savings
                </a>
              </div>

              {/* Dynamic stats banner */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-800 max-w-md mx-auto lg:mx-0">
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-[#FF5E36]">₹12 Cr+</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Expenses Saved</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-white">1.5L+</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trips Planned</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-amber-500">4.9★</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">User Rating</p>
                </div>
              </div>
            </div>

            {/* Interactive Mock UI Container */}
            <div className="mt-16 lg:mt-0 lg:col-span-6 relative flex justify-center w-full">
              {/* Glowing backing */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF5E36] via-[#FFC300] to-teal-500 rounded-3xl opacity-20 blur-xl"></div>
              
              {/* Mock Dashboard App card */}
              <div className="relative w-full max-w-md bg-slate-900 text-white rounded-3xl shadow-2xl overflow-hidden border border-white/10 hover-lift text-left">
                {/* Header bar */}
                <div className="flex justify-between items-center bg-[#18181b] px-6 py-4 border-b border-white/5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5e57]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
                  </div>
                  <span className="text-[10px] font-bold text-white/50 tracking-wider uppercase">Active Trip Board</span>
                  <div className="w-3.5 h-3.5 rounded bg-white/10"></div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Dashboard Hero info */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm tracking-tight text-white">{currentTrip.title}</h4>
                      <p className="text-[10px] text-white/50 font-sans mt-0.5">{currentTrip.subtitle}</p>
                    </div>
                    <span className="px-2.5 py-0.5 text-[9px] font-extrabold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full uppercase">
                      {currentTrip.badge}
                    </span>
                  </div>

                  {/* Budget tracker progress */}
                  <div className="bg-slate-800/40 rounded-2xl p-4 border border-white/5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold text-white/60 uppercase tracking-wider">Budget Status</span>
                      <span className="text-xs font-bold text-amber-500">{tripConfig[style].tripBudgetStatus}</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-3 p-0.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-[#FF5E36] to-[#FFC300] h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${calculatedPercentage}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center mt-2 text-[9px] text-white/40 font-bold">
                      <span>{calculatedPercentage}% Expended</span>
                      <span className="text-teal-400">Est. Savings: ₹{calculatedSavings.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Route Timeline mockup */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-white/45 uppercase tracking-wider block">Itinerary Milestones</span>
                    
                    {/* Node 1 */}
                    <div className="flex space-x-3 items-start relative pl-1">
                      <div className="absolute top-1 bottom-0 left-2.5 w-0.5 bg-slate-800"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FF5E36] mt-1.5 z-10 ring-4 ring-[#FF5E36]/10"></div>
                      <div className="flex-1 bg-slate-800/30 rounded-xl p-2.5 border border-white/5 flex justify-between items-center">
                        <div className="text-left">
                          <p className="text-[11px] font-bold text-white">{currentTrip.milestone1.name}</p>
                          <p className="text-[9px] text-white/50 mt-0.5">{currentTrip.milestone1.desc}</p>
                        </div>
                        <span className="text-xs font-bold text-white/80">{currentTrip.milestone1.cost.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {/* Node 2 */}
                    <div className="flex space-x-3 items-start relative pl-1">
                      <div className="absolute top-1 bottom-0 left-2.5 w-0.5 bg-transparent"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500 mt-1.5 z-10 ring-4 ring-amber-500/10"></div>
                      <div className="flex-1 bg-slate-800/30 rounded-xl p-2.5 border border-white/5 flex justify-between items-center">
                        <div className="text-left">
                          <p className="text-[11px] font-bold text-white">{currentTrip.milestone2.name}</p>
                          <p className="text-[9px] text-white/50 mt-0.5">{currentTrip.milestone2.desc}</p>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-xs font-bold text-amber-500">₹{currentTrip.milestone2.cost.toLocaleString('en-IN')}</span>
                          <span className="line-through text-white/30 text-[8px]">₹{currentTrip.milestone2.originalCost.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expense categories distribution */}
                  <div className="pt-3.5 border-t border-white/5 flex flex-wrap gap-2 justify-center">
                    <span className="px-2 py-0.5 rounded bg-slate-950 text-[9px] font-bold text-white/60 border border-white/5">🚗 Transit: {currentTrip.transitPercent}%</span>
                    <span className="px-2 py-0.5 rounded bg-slate-950 text-[9px] font-bold text-white/60 border border-white/5">🏨 Stays: {currentTrip.staysPercent}%</span>
                    <span className="px-2 py-0.5 rounded bg-slate-950 text-[9px] font-bold text-white/60 border border-white/5">🍲 Food: {currentTrip.foodPercent}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Summary Section */}
      <section id="features" className="py-20 lg:py-28 bg-[#0a1220] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header titles */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF5E36]">Happy & Cost-Effective Travel</h2>
            <p className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Everything you need for hassle-free Indian travel optimization
            </p>
            <p className="text-sm text-slate-400 font-medium leading-relaxed">
              We coordinate Indian transport networks (IRCTC, buses, outstation cabs), regional layovers, food preferences, and UPI bill logs to give you the ultimate budget freedom.
            </p>
          </div>

          {/* Grid layout */}
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-slate-900/60 rounded-3xl p-8 border border-white/5 hover-lift shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#FF5E36]/10 flex items-center justify-center text-[#FF5E36] mb-6 border border-[#FF5E36]/20">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">Smart Rupee Tracker</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  Track dynamic costs in Indian Rupees, set alerts on daily limits, log local street cash, and integrate digital diaries. No more spreadsheet headaches.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/5">
                <span className="text-[#FF5E36] text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 hover:gap-2.5 transition-all duration-150 cursor-pointer">
                  Learn more <span>&rarr;</span>
                </span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-900/60 rounded-3xl p-8 border border-white/5 hover-lift shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-6 border border-amber-500/20">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">Route & Transit Optimizer</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  Our algorithm re-orders stops to save fuel on road trips and highlights cheap layover combinations across IRCTC sleeper/AC trains, private luxury buses, and cabs.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/5">
                <span className="text-[#FF5E36] text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 hover:gap-2.5 transition-all duration-150 cursor-pointer">
                  Explore algorithms <span>&rarr;</span>
                </span>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-900/60 rounded-3xl p-8 border border-white/5 hover-lift shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-6 border border-teal-500/20">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">Group Fare Splitting</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  Invite friends to edit your travel board. Divide shared costs (like group homestays, outstation cabs, or meals) with automated bill-split summaries ready for UPI.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/5">
                <span className="text-[#FF5E36] text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 hover:gap-2.5 transition-all duration-150 cursor-pointer">
                  See sharing controls <span>&rarr;</span>
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Simulator Section */}
      <section id="simulator" className="py-20 lg:py-28 bg-[#0e1d35] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left mb-12 lg:mb-0">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF5E36]">Quick Estimator Widget</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Simulate your optimized savings instantly
              </h2>
              <p className="text-sm text-slate-300 font-medium leading-relaxed">
                Adjust the toggles to estimate how much your itinerary can save when optimized via BudgetTrail's Indian accommodation and transport layover algorithms.
              </p>
              <div className="inline-flex items-center space-x-3 px-4 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30">
                <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs font-semibold text-slate-300">Based on historical domestic trips within India.</span>
              </div>
            </div>

            {/* Slider / Selection UI Card */}
            <div className="lg:col-span-7">
              <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-xl space-y-8">
                
                {/* Duration Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-white uppercase tracking-wider">Trip Duration: {days} Days</label>
                    <span className="text-xs font-bold text-white bg-slate-950 border border-white/10 px-3 py-1 rounded-full">{days} Days</span>
                  </div>
                  <input 
                    type="range" 
                    min="3" 
                    max="30" 
                    value={days}
                    onChange={(e) => setDays(parseInt(e.target.value))}
                    className="w-full h-2 rounded-lg bg-slate-950 border border-white/5 cursor-pointer accent-[#FF5E36]"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-bold">
                    <span>3 Days</span>
                    <span>15 Days</span>
                    <span>30 Days</span>
                  </div>
                </div>

                {/* Travel Style Toggles */}
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-white uppercase tracking-wider block">Travel Mode & Lodging Style</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { key: 'backpacker', label: '🎒 Backpacker', desc: 'Hostels, Sleeper Trains' },
                      { key: 'moderate', label: '🚗 Moderate', desc: '3-Star, AC Cabs & Buses' },
                      { key: 'luxury', label: '🏨 Luxury', desc: 'Resorts, Flights & Suite' }
                    ].map((item) => (
                      <button
                        key={item.key}
                        onClick={() => setStyle(item.key)}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 ${
                          style === item.key 
                            ? 'border-[#FF5E36] bg-[#FF5E36]/10' 
                            : 'border-slate-800 bg-[#070e1d] hover:border-slate-600 hover:bg-slate-800/40'
                        }`}
                      >
                        <span className="font-bold text-xs text-white">{item.label}</span>
                        <span className="text-[9px] text-slate-500 mt-1.5 text-center leading-none font-medium">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Calculations Output */}
                <div className="bg-slate-950 rounded-2xl p-6 text-white grid grid-cols-2 gap-4 divide-x divide-white/10 border border-white/5">
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-[10px] text-white/50 font-bold uppercase tracking-wider">Estimated Total</span>
                    <span className="text-2xl sm:text-3xl font-black text-white mt-1">₹{calculatedTotal.toLocaleString('en-IN')}</span>
                    <span className="text-[9px] text-white/40 mt-1.5">₹{costPerDay[style].toLocaleString('en-IN')}/day base</span>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">Optimized Savings</span>
                    <span className="text-2xl sm:text-3xl font-black text-teal-400 mt-1">₹{calculatedSavings.toLocaleString('en-IN')}</span>
                    <span className="text-[9px] text-amber-500/60 mt-1.5 font-bold">Average 25% cost reduction</span>
                  </div>
                </div>

                <div className="text-center">
                  <a href="/signup" className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-[#FF5E36] hover:bg-[#E04620] text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 w-full shadow-lg shadow-[#FF5E36]/20">
                    Apply Optimization in Planner
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section id="why-us" className="py-20 lg:py-24 bg-[#0a1220] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-[10px] font-bold uppercase tracking-wider text-amber-500">Indian Traveler Reviews</h2>
            <p className="text-3xl sm:text-4xl font-black text-white">Adventures designed without budget friction</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Quote 1 */}
            <div className="bg-slate-900/60 rounded-3xl p-8 border border-white/5 flex flex-col justify-between">
              <p className="text-xs font-semibold italic text-white/80 leading-relaxed text-left">
                "Planned a budget road trip from Bangalore to Ooty. Saved over ₹4,500 in fuel and local homestays using the route optimizer! Unbelievably easy to use."
              </p>
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-[#FF5E36] flex items-center justify-center font-bold text-xs text-white">
                  AS
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold">Amit Sharma</h4>
                  <p className="text-[9px] text-white/50 font-medium">Road Trip (Bangalore to Ooty)</p>
                </div>
              </div>
            </div>

            {/* Quote 2 */}
            <div className="bg-slate-900/60 rounded-3xl p-8 border border-white/5 flex flex-col justify-between">
              <p className="text-xs font-semibold italic text-white/80 leading-relaxed text-left">
                "Auto-converting group expenses and splitting shared auto-rickshaw and dinner bills with friends in Pondicherry was incredibly simple. No more manual calculations."
              </p>
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-900 flex items-center justify-center font-bold text-xs">
                  PP
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold">Priya Patel</h4>
                  <p className="text-[9px] text-white/50 font-medium">Pondicherry Backpacking</p>
                </div>
              </div>
            </div>

            {/* Quote 3 */}
            <div className="bg-slate-900/60 rounded-3xl p-8 border border-white/5 flex flex-col justify-between">
              <p className="text-xs font-semibold italic text-white/80 leading-relaxed text-left">
                "The threshold alerts kept me from spending too much on restaurants in Mumbai. Super helpful for family budget planning on domestic vacations!"
              </p>
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-teal-500 text-slate-900 flex items-center justify-center font-bold text-xs">
                  RI
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold">Rajesh Iyer</h4>
                  <p className="text-[9px] text-white/50 font-medium">Family Trip to Mumbai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Get Started Callout */}
      <section id="get-started" className="py-20 lg:py-28 bg-[#070e1d] relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 sm:p-16 shadow-2xl relative overflow-hidden text-center space-y-6">
            <div className="absolute top-[-20%] right-[-10%] w-60 h-60 rounded-full bg-[#FF5E36]/10 blur-2xl"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-60 h-60 rounded-full bg-teal-500/10 blur-2xl"></div>
            
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Ready to start your next adventure?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto font-semibold leading-relaxed">
              Create your account now and plan your first trip. Build itineraries, coordinate with friends, and optimize every travel milestone.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
              <a href="/signup" className="hover-lift px-8 py-4 bg-[#FF5E36] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#E04620] transition-all duration-200 w-full sm:w-auto shadow-lg shadow-[#FF5E36]/30">
                Sign Up for Free
              </a>
              <a href="/login" className="hover-lift px-8 py-4 bg-slate-950 border border-white/10 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-all duration-200 w-full sm:w-auto">
                Explore Demo Board
              </a>
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide pt-2">No credit card required • Unlimited test itineraries</p>
          </div>
        </div>
      </section>

      {/* Simplified Footer */}
      <footer id="about" className="bg-[#050b15] border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-[#FF5E36] flex items-center justify-center text-white font-bold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <span className="font-bold text-white">BudgetTrail</span>
          </div>
          <p className="text-[10px] text-slate-500 font-bold tracking-wider">
            © {new Date().getFullYear()} BudgetTrail – Smart Travel Optimization Platform. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            <a href="#privacy" className="hover:text-[#FF5E36]">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#FF5E36]">Terms of Service</a>
            <a href="#cookies" className="hover:text-[#FF5E36]">Cookie Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
