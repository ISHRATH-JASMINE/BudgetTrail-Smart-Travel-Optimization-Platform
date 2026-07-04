import React, { useState } from 'react';

export default function LandingPage() {
  const [days, setDays] = useState(7);
  const [style, setStyle] = useState('backpacker'); // backpacker, moderate, luxury
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simple simulator costs in INR
  const costPerDay = {
    backpacker: 1200,  // Dharamshalas, Hostels, Sleeper Trains, Street Food
    moderate: 4000,    // 3-Star Hotels, AC Train/Cab, Dhabas & Cafes
    luxury: 12500      // Heritage Resorts, Flights, AC Cabs, Fine Dining
  };

  const optimizationSavings = {
    backpacker: 300,   // Sourcing cheaper stays, local transit guides
    moderate: 1000,    // Layover/route stops optimizations
    luxury: 3000       // Group booking deals, airport cab pooling
  };

  const calculatedTotal = days * costPerDay[style];
  const calculatedSavings = days * optimizationSavings[style];

  return (
    <div className="min-h-screen bg-[#FFF9EE] text-slate-800 font-sans selection:bg-[#FF5E36] selection:text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 glassmorphism w-full transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-[#FF5E36] flex items-center justify-center text-white shadow-md shadow-[#FF5E36]/20 transition-transform duration-300 group-hover:rotate-12">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-[#FF5E36] transition-colors duration-200">
                Budget<span className="text-[#FF5E36]">Trail</span>
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex space-x-8 text-sm font-semibold">
              <a href="#features" className="text-slate-700 hover:text-[#FF5E36] transition-colors duration-200 py-2">Smart Features</a>
              <a href="#simulator" className="text-slate-700 hover:text-[#FF5E36] transition-colors duration-200 py-2">Rupee Simulator</a>
              <a href="#why-us" className="text-slate-700 hover:text-[#FF5E36] transition-colors duration-200 py-2">Why BudgetTrail</a>
              <a href="#about" className="text-slate-700 hover:text-[#FF5E36] transition-colors duration-200 py-2">About</a>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center space-x-4">
              <a href="/login" className="text-slate-800 font-semibold hover:text-[#FF5E36] transition-colors duration-200">Log In</a>
              <a href="/signup" className="hover-lift inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#FF5E36] text-white font-semibold shadow-lg shadow-[#FF5E36]/25 hover:bg-[#E04620] transition-all duration-200">
                Start Free Trail
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-800 hover:text-[#FF5E36] focus:outline-none"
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
          <div className="md:hidden bg-[#FFF9EE] border-b border-[#FF5E36]/20 px-4 pt-2 pb-6 space-y-3">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-[#FFC300]/10">Smart Features</a>
            <a href="#simulator" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-[#FFC300]/10">Rupee Simulator</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-[#FFC300]/10">Why BudgetTrail</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-[#FFC300]/10">About</a>
            <div className="pt-4 border-t border-slate-200 flex flex-col space-y-3">
              <a href="/login" className="text-center py-2 font-semibold">Log In</a>
              <a href="/signup" className="text-center py-2.5 rounded-lg bg-[#FF5E36] text-white font-semibold">Start Free Trail</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
        {/* Colorful Abstract shapes representing happy mood and marigold vibes */}
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-[#FFC300]/25 blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] rounded-full bg-[#FF5E36]/15 blur-3xl -z-10"></div>
        <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] rounded-full bg-[#00D2C4]/10 blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            {/* Hero text */}
            <div className="text-center lg:text-left lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#FFC300]/30 border border-[#FFC300]/50">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5E36] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5E36]"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E04620]">Happy Indian Travel Planner 🇮🇳</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-none">
                Plan Smarter.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E36] via-[#FFC300] to-[#3A56FF]">Travel Happier.</span><br />
                Stay Within Budget.
              </h1>

              <p className="text-lg text-slate-700 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                BudgetTrail is the ultimate platform for cost-conscious Indian adventurers. Design multi-stop itineraries, instantly generate train, bus, and cab estimates, and split group expenses seamlessly.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
                <a href="/signup" className="hover-lift px-8 py-4 rounded-2xl bg-[#FF5E36] text-white font-bold text-base shadow-xl shadow-[#FF5E36]/30 hover:bg-[#E04620] transition-all duration-200 text-center">
                  Plan Your Trip For Free
                </a>
                <a href="#simulator" className="hover-lift px-8 py-4 rounded-2xl bg-white border-2 border-[#FFC300] text-slate-900 font-bold text-base hover:bg-[#FFF9EE] transition-all duration-200 text-center flex items-center justify-center gap-2">
                  <svg className="w-5 h-5 text-[#FF5E36]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 8h6m-6 2h6m-6 2h6M3 10a7 7 0 1114 0 7 7 0 01-14 0z" />
                  </svg>
                  Simulate Rupee Savings
                </a>
              </div>

              {/* Dynamic stats banner */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200 max-w-md mx-auto lg:mx-0">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#FF5E36]">₹12 Cr+</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Expenses Saved</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">1.5L+</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Trips Planned</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#FFC300]">4.9★</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">User Rating</p>
                </div>
              </div>
            </div>

            {/* Interactive Mock UI Container */}
            <div className="mt-16 lg:mt-0 lg:col-span-6 relative flex justify-center">
              {/* Glowing decorative backing */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF5E36] via-[#FFC300] to-[#00D2C4] rounded-3xl opacity-25 blur-xl"></div>
              
              {/* Mock Dashboard App card */}
              <div className="relative w-full max-w-md bg-slate-900 text-white rounded-3xl shadow-2xl overflow-hidden border border-white/10 hover-lift">
                {/* Header bar */}
                <div className="flex justify-between items-center bg-slate-950 px-6 py-4 border-b border-white/5">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-[#FF5E36]"></span>
                    <span className="w-3 h-3 rounded-full bg-[#FFC300]"></span>
                    <span className="w-3 h-3 rounded-full bg-[#00D2C4]"></span>
                  </div>
                  <span className="text-xs font-semibold text-white/55 tracking-wide uppercase">Active Trip Board</span>
                  <div className="w-4 h-4 rounded bg-white/10"></div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Dashboard Hero info */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-lg">Rajasthan Royal Adventure</h4>
                      <p className="text-xs text-white/60">Delhi ➔ Jaipur ➔ Udaipur • 4 Friends</p>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-extrabold tracking-wider bg-[#FFC300]/25 text-[#FFC300] border border-[#FFC300]/30 rounded-full uppercase">
                      optimized
                    </span>
                  </div>

                  {/* Budget tracker progress */}
                  <div className="bg-slate-800/60 rounded-2xl p-4 border border-white/5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold text-white/70">Budget Status</span>
                      <span className="text-xs font-bold text-[#FFC300]">₹24,000 / ₹35,000</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-3.5 p-0.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-[#FF5E36] to-[#FFC300] h-2.5 rounded-full" style={{ width: '68%' }}></div>
                    </div>
                    <div className="flex justify-between items-center mt-2.5 text-[10px] text-white/50">
                      <span>68% Expended</span>
                      <span className="text-[#00D2C4] font-semibold">Est. Savings: ₹6,500</span>
                    </div>
                  </div>

                  {/* Route Timeline mockup */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-white/60 uppercase tracking-wider block">Itinerary Milestones</span>
                    
                    {/* Node 1 */}
                    <div className="flex space-x-3 items-start relative pl-2">
                      <div className="absolute top-1 bottom-0 left-3.5 w-0.5 bg-gradient-to-b from-[#FF5E36] to-slate-800"></div>
                      <div className="w-3 h-3 rounded-full bg-[#FF5E36] mt-1 z-10 ring-4 ring-[#FF5E36]/20"></div>
                      <div className="flex-1 bg-slate-800/40 rounded-xl p-2.5 border border-white/5 flex justify-between items-center">
                        <div>
                          <p className="text-xs font-bold">Delhi Airport (DEL) Terminal 3</p>
                          <p className="text-[10px] text-white/50">Outstation Cab • Day 1</p>
                        </div>
                        <span className="text-xs font-bold text-white/80">₹1,800</span>
                      </div>
                    </div>

                    {/* Node 2 */}
                    <div className="flex space-x-3 items-start relative pl-2">
                      <div className="absolute top-1 bottom-0 left-3.5 w-0.5 bg-gradient-to-b from-slate-800 to-transparent"></div>
                      <div className="w-3 h-3 rounded-full bg-[#FFC300] mt-1 z-10 ring-4 ring-[#FFC300]/20"></div>
                      <div className="flex-1 bg-slate-800/40 rounded-xl p-2.5 border border-white/5 flex justify-between items-center">
                        <div>
                          <p className="text-xs font-bold">Hawa Mahal Heritage Hotel</p>
                          <p className="text-[10px] text-white/50">3 Nights • Room Shared</p>
                        </div>
                        <span className="text-xs font-bold text-[#FFC300]">₹7,200 <span className="line-through text-white/30 text-[9px]">₹9,600</span></span>
                      </div>
                    </div>
                  </div>

                  {/* Expense categories distribution */}
                  <div className="pt-2 border-t border-white/5 flex flex-wrap gap-2 justify-center">
                    <span className="px-2.5 py-1 rounded bg-slate-950 text-[10px] font-medium text-white/70">🚗 Transit: 30%</span>
                    <span className="px-2.5 py-1 rounded bg-slate-950 text-[10px] font-medium text-white/70">🏨 Stays: 50%</span>
                    <span className="px-2.5 py-1 rounded bg-slate-950 text-[10px] font-medium text-white/70">🍲 Food: 20%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Summary Section */}
      <section id="features" className="py-20 lg:py-28 bg-[#FFC300]/10 border-y border-[#FFC300]/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header titles */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#E04620]">Happy & Cost-Effective Travel</h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Everything you need for hassle-free Indian travel optimization
            </p>
            <p className="text-base text-slate-600 font-medium">
              We coordinate Indian transport networks (IRCTC, buses, outstation cabs), regional layovers, food preferences, and UPI bill logs to give you the ultimate budget freedom.
            </p>
          </div>

          {/* Grid layout */}
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 hover-lift shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#FF5E36]/10 flex items-center justify-center text-[#FF5E36] mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Rupee Tracker</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Track dynamic costs in Indian Rupees, set alerts on daily limits, log local street cash, and integrate digital diaries. No more spreadsheet headaches.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100">
                <span className="text-[#FF5E36] text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 hover:gap-2.5 transition-all duration-150 cursor-pointer">
                  Learn more <span>&rarr;</span>
                </span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 hover-lift shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#FFC300]/25 flex items-center justify-center text-[#D4A200] mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Route & Transit Optimizer</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Our algorithm re-orders stops to save fuel on road trips and highlights cheap layover combinations across IRCTC sleeper/AC trains, private luxury buses, and cabs.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100">
                <span className="text-[#FF5E36] text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 hover:gap-2.5 transition-all duration-150 cursor-pointer">
                  Explore algorithms <span>&rarr;</span>
                </span>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 hover-lift shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#00D2C4]/20 flex items-center justify-center text-[#00A398] mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Group Fare Splitting</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Invite friends to edit your travel board. Divide shared costs (like group homestays, outstation cabs, or meals) with automated bill-split summaries ready for UPI.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100">
                <span className="text-[#FF5E36] text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 hover:gap-2.5 transition-all duration-150 cursor-pointer">
                  See sharing controls <span>&rarr;</span>
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Simulator Section */}
      <section id="simulator" className="py-20 lg:py-28 bg-[#FFF9EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left mb-12 lg:mb-0">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF5E36]">Quick Estimator Widget</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Simulate your optimized savings instantly
              </h2>
              <p className="text-base text-slate-700 font-medium">
                Adjust the toggles to estimate how much your itinerary can save when optimized via BudgetTrail's Indian accommodation and transport layover algorithms.
              </p>
              <div className="inline-flex items-center space-x-3 px-4 py-2.5 rounded-2xl bg-[#FFC300]/20 border border-[#FFC300]/40">
                <svg className="w-5 h-5 text-[#FF5E36]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs font-semibold text-slate-800">Based on historical domestic trips within India.</span>
              </div>
            </div>

            {/* Slider / Selection UI Card */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#FFC300]/30 shadow-xl space-y-8">
                
                {/* Duration Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Trip Duration: {days} Days</label>
                    <span className="text-xs font-semibold text-white bg-slate-900 px-2.5 py-1 rounded-full">{days} Days</span>
                  </div>
                  <input 
                    type="range" 
                    min="3" 
                    max="30" 
                    value={days}
                    onChange={(e) => setDays(parseInt(e.target.value))}
                    className="w-full h-2.5 bg-cream-dark rounded-lg appearance-none cursor-pointer accent-[#FF5E36]"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-semibold">
                    <span>3 Days</span>
                    <span>15 Days</span>
                    <span>30 Days</span>
                  </div>
                </div>

                {/* Travel Style Toggles */}
                <div className="space-y-4">
                  <label className="text-sm font-bold text-slate-900 uppercase tracking-wider block">Travel Mode & Lodging Style</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { key: 'backpacker', label: '🎒 Backpacker', desc: 'Hostels, Sleeper Trains' },
                      { key: 'moderate', label: '🚗 Moderate', desc: '3-Star, AC Cabs & Buses' },
                      { key: 'luxury', label: '🏨 Luxury', desc: 'Resorts, Flights & Rentals' }
                    ].map((item) => (
                      <button
                        key={item.key}
                        onClick={() => setStyle(item.key)}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 ${
                          style === item.key 
                            ? 'border-[#FF5E36] bg-[#FF5E36]/10' 
                            : 'border-slate-200 hover:border-[#FF5E36]/50 hover:bg-[#FFC300]/10'
                        }`}
                      >
                        <span className="font-bold text-sm text-slate-900">{item.label}</span>
                        <span className="text-[10px] text-slate-500 mt-1 text-center leading-none">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Calculations Output */}
                <div className="bg-slate-900 rounded-2xl p-6 text-white grid grid-cols-2 gap-4 divide-x divide-white/10">
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-xs text-white/60 font-semibold uppercase tracking-wider">Estimated Total</span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-white mt-1">₹{calculatedTotal.toLocaleString('en-IN')}</span>
                    <span className="text-[10px] text-white/40 mt-1">₹{costPerDay[style].toLocaleString('en-IN')}/day base</span>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-xs text-[#FFC300] font-bold uppercase tracking-wider">Optimized Savings</span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#00D2C4] mt-1">₹{calculatedSavings.toLocaleString('en-IN')}</span>
                    <span className="text-[10px] text-[#FFC300]/70 mt-1">Average 25% cost reduction</span>
                  </div>
                </div>

                <div className="text-center">
                  <a href="/signup" className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-[#FF5E36] hover:bg-[#E04620] text-white font-bold transition-all duration-200 w-full shadow-lg shadow-[#FF5E36]/20">
                    Apply Optimization in Planner
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section id="why-us" className="py-20 lg:py-24 bg-slate-900 text-white relative">
        <div className="absolute inset-0 bg-radial-gradient from-[#FF5E36]/10 to-transparent opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FFC300]">Indian Traveler Reviews</h2>
            <p className="text-3xl sm:text-4xl font-extrabold">Adventures designed without budget friction</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Quote 1 */}
            <div className="bg-slate-800/50 rounded-3xl p-8 border border-white/10 flex flex-col justify-between">
              <p className="text-sm font-medium italic text-white/80 leading-relaxed">
                "Planned a budget road trip from Bangalore to Ooty. Saved over ₹4,500 in fuel and local homestays using the route optimizer! Unbelievably easy to use."
              </p>
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-[#FF5E36] flex items-center justify-center font-bold text-sm text-white">
                  AS
                </div>
                <div>
                  <h4 className="text-sm font-bold">Amit Sharma</h4>
                  <p className="text-[10px] text-white/50">Road Trip (Bangalore to Ooty)</p>
                </div>
              </div>
            </div>

            {/* Quote 2 */}
            <div className="bg-slate-800/50 rounded-3xl p-8 border border-white/10 flex flex-col justify-between">
              <p className="text-sm font-medium italic text-white/80 leading-relaxed">
                "Auto-converting group expenses and splitting shared auto-rickshaw and dinner bills with friends in Pondicherry was incredibly simple. No more manual calculations."
              </p>
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-[#FFC300] text-slate-900 flex items-center justify-center font-bold text-sm">
                  PP
                </div>
                <div>
                  <h4 className="text-sm font-bold">Priya Patel</h4>
                  <p className="text-[10px] text-white/50">Pondicherry Backpacking</p>
                </div>
              </div>
            </div>

            {/* Quote 3 */}
            <div className="bg-slate-800/50 rounded-3xl p-8 border border-white/10 flex flex-col justify-between">
              <p className="text-sm font-medium italic text-white/80 leading-relaxed">
                "The threshold alerts kept me from spending too much on restaurants in Mumbai. Super helpful for family budget planning on domestic vacations!"
              </p>
              <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-[#00D2C4] text-slate-900 flex items-center justify-center font-bold text-sm">
                  RI
                </div>
                <div>
                  <h4 className="text-sm font-bold">Rajesh Iyer</h4>
                  <p className="text-[10px] text-white/50">Family Trip to Mumbai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Get Started Callout */}
      <section id="get-started" className="py-20 lg:py-28 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFC300]/30 rounded-3xl p-8 sm:p-16 border border-[#FFC300]/40 shadow-2xl relative overflow-hidden text-center space-y-6">
            <div className="absolute top-[-20%] right-[-10%] w-60 h-60 rounded-full bg-[#FF5E36]/20 blur-2xl"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-60 h-60 rounded-full bg-[#00D2C4]/20 blur-2xl"></div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Ready to start your next adventure?
            </h2>
            <p className="text-base text-slate-700 max-w-xl mx-auto font-medium">
              Create your account now and plan your first trip. Build itineraries, coordinate with friends, and optimize every travel milestone.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button className="hover-lift px-8 py-4 bg-[#FF5E36] text-white font-bold text-base rounded-2xl hover:bg-[#E04620] transition-all duration-200 w-full sm:w-auto shadow-lg shadow-[#FF5E36]/30">
                Sign Up for Free
              </button>
              <button className="hover-lift px-8 py-4 bg-white/80 border border-slate-200 text-slate-800 font-bold text-base rounded-2xl hover:bg-white transition-all duration-200 w-full sm:w-auto">
                Explore Demo Board
              </button>
            </div>
            <p className="text-xs text-slate-500 font-semibold pt-2">No credit card required • Unlimited test itineraries</p>
          </div>
        </div>
      </section>

      {/* Simplified Footer */}
      <footer id="about" className="bg-[#FFF9EE] border-t border-[#FFC300]/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-[#FF5E36] flex items-center justify-center text-white font-bold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <span className="font-bold text-slate-900">BudgetTrail</span>
          </div>
          <p className="text-xs text-slate-500 font-semibold">
            © {new Date().getFullYear()} BudgetTrail – Smart Travel Optimization Platform. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6 text-xs text-slate-600 font-bold">
            <a href="#privacy" className="hover:text-[#FF5E36]">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#FF5E36]">Terms of Service</a>
            <a href="#cookies" className="hover:text-[#FF5E36]">Cookie Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
