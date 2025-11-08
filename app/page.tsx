'use client';

import { useState } from 'react';
import Image from 'next/image';
import Hero from '@/components/Hero';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white">
      {/* Header */}
      <header className="bg-[#1A1A1A] px-4 sm:px-6 lg:px-8 py-0 md:h-[100px] h-[60px]" style={{ minHeight: '40px', overflow: 'visible', position: 'relative', zIndex: 50 }}>
        <nav className="max-w-7xl mx-auto flex items-center justify-between relative" style={{ height: '100%' }}>
          <div className="flex items-center md:absolute md:left-4 md:top-1/2 md:-translate-y-1/2 relative md:z-10" style={{ zIndex: 10 }}>
        <Image
              src="/logo-removebg-preview.png" 
              alt="DAVAS EV CHARGE" 
              width={400} 
              height={150}
              className="h-10 sm:h-12 md:h-16 lg:h-20 xl:h-24 w-auto"
              style={{ position: 'relative', maxWidth: '100%' }}
          priority
        />
          </div>
          <div className="hidden md:flex items-center gap-6 lg:gap-24 ml-auto" style={{ position: 'relative', zIndex: 10 }}>
            <a href="#home" className="text-white hover:text-[#E60000] transition-colors">Home</a>
            <a href="#about" className="text-white hover:text-[#E60000] transition-colors">About</a>
            <a href="#services" className="text-white hover:text-[#E60000] transition-colors">Services</a>
            <a href="#partner" className="text-white hover:text-[#E60000] transition-colors">Partner with us</a>
            <a href="#contact" className="text-white hover:text-[#E60000] transition-colors">Contact</a>
          </div>
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>
        {mobileMenuOpen && (
          <div className="md:hidden px-4 py-4 bg-[#1A1A1A] border-t border-[#2C2C2C]">
            <div className="flex flex-col gap-4">
              <a href="#home" className="text-white hover:text-[#E60000] transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="#about" className="text-white hover:text-[#E60000] transition-colors" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#services" className="text-white hover:text-[#E60000] transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#partner" className="text-white hover:text-[#E60000] transition-colors" onClick={() => setMobileMenuOpen(false)}>Partner with us</a>
              <a href="#contact" className="text-white hover:text-[#E60000] transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <section id="services" className="bg-[#0D120E] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-[#FF0A0A] text-xs sm:text-sm uppercase tracking-wider mb-2">OUR SERVICES</p>
            <h2 
              className="text-white mb-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(20px, 4vw, 32px)',
                lineHeight: '100%',
                letterSpacing: '0%',
                width: '555px',
                maxWidth: '100%',
                height: 'auto',
                minHeight: '39px',
                opacity: 1,
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              Comprehensive Charging Solutions
            </h2>
            <p 
              className="mx-auto px-4"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: 'clamp(14px, 2.5vw, 20px)',
                lineHeight: '120%',
                letterSpacing: '0%',
                textAlign: 'center',
                width: '770px',
                maxWidth: '100%',
                height: 'auto',
                minHeight: '24px',
                opacity: 1,
                color: '#CCCCCC',
              }}
            >
              We provide end-to-end charging solutions for individuals, business, and fleet operators.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Home Charging Card */}
            <div 
              className="bg-[#242222AD] p-4 sm:p-6 md:p-8 mx-auto"
              style={{
                width: '396px',
                maxWidth: '100%',
                height: 'auto',
                minHeight: '453px',
                borderRadius: '33px',
                border: '1px solid',
                borderColor: '#2C2C2C',
                opacity: 1,
              }}
            >
              <div className="mb-4">
                <svg className="w-12 h-12 text-[#E60000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Home Charging</h3>
              <p className="text-[#FFFFFF80] text-sm sm:text-base mb-6">
                Smart home charging solutions with flexible payment options and 24/7 support.
              </p>
              <ul className="space-y-3 mb-6">
                {["7.4kW AC Charging", "Smart Load Management", "Mobile App Control", "Energy Monitoring"].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-[#FFFFFF80] text-sm sm:text-base">
                    <span className="text-[#E60000]">&gt;</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3">
                <span 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: 'clamp(16px, 2.5vw, 20px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    width: '172px',
                    maxWidth: '100%',
                    height: 'auto',
                    minHeight: '24px',
                    opacity: 1,
                    color: '#FF0A0AE5',
                    display: 'inline-block',
                  }}
                >
                  Custom Solutions
                </span>
                <button 
                  className="rounded-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-[237px]"
                  style={{
                    height: '43px',
                    backgroundColor: '#FF0A0A',
                    color: '#FFFFFF',
                    opacity: 1,
                    borderRadius: '16px',
                    border: '1px solid white',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    fontSize: 'clamp(18px, 3vw, 24px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                  }}
                >
                  Contact Us <span>&gt;</span>
                </button>
              </div>
            </div>

            {/* Commercial Charging Card */}
            <div 
              className="bg-[#242222AD] p-4 sm:p-6 md:p-8 mx-auto"
              style={{
                width: '396px',
                maxWidth: '100%',
                height: 'auto',
                minHeight: '453px',
                borderRadius: '33px',
                border: '1px solid',
                borderColor: '#2C2C2C',
                opacity: 1,
              }}
            >
              <div className="mb-4">
                <svg className="w-12 h-12 text-[#E60000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Commercial Charging</h3>
              <p className="text-[#FFFFFF80] text-sm sm:text-base mb-6">
                High-power charging stations for businesses, malls, and public spaces.
              </p>
              <ul className="space-y-3 mb-6">
                {["22kW - 350kW DC Fast Charging", "Revenue Management", "Load Balancing", "24/7 Support"].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-[#FFFFFF80] text-sm sm:text-base">
                    <span className="text-[#E60000]">&gt;</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3">
                <span 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: 'clamp(16px, 2.5vw, 20px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    width: '172px',
                    maxWidth: '100%',
                    height: 'auto',
                    minHeight: '24px',
                    opacity: 1,
                    color: '#FF0A0AE5',
                    display: 'inline-block',
                  }}
                >
                  Custom Solutions
                </span>
                <button 
                  className="rounded-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-[237px]"
                  style={{
                    height: '43px',
                    backgroundColor: '#FF0A0A',
                    color: '#FFFFFF',
                    opacity: 1,
                    borderRadius: '16px',
                    border: '1px solid white',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    fontSize: 'clamp(18px, 3vw, 24px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                  }}
                >
                  Contact Us <span>&gt;</span>
                </button>
              </div>
            </div>

            {/* Fleet Solutions Card */}
            <div 
              className="bg-[#242222AD] p-4 sm:p-6 md:p-8 mx-auto"
              style={{
                width: '396px',
                maxWidth: '100%',
                height: 'auto',
                minHeight: '453px',
                borderRadius: '33px',
                border: '1px solid',
                borderColor: '#2C2C2C',
                opacity: 1,
              }}
            >
              <div className="mb-4">
                <svg className="w-12 h-12 text-[#E60000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Fleet Solutions</h3>
              <p className="text-[#FFFFFF80] text-sm sm:text-base mb-6">
                Dedicated charging infrastructure for electric fleet operators.
              </p>
              <ul className="space-y-3 mb-6">
                {["Scalable Infrastructure", "Fleet Management", "Real-time Monitoring", "Priority Support"].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-[#FFFFFF80] text-sm sm:text-base">
                    <span className="text-[#E60000]">&gt;</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3">
                <span 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 600,
                    fontSize: 'clamp(16px, 2.5vw, 20px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    width: '202px',
                    maxWidth: '100%',
                    height: 'auto',
                    minHeight: '24px',
                    opacity: 1,
                    color: '#FF0A0AE5',
                    display: 'inline-block',
                  }}
                >
                  Contact for Quote
                </span>
                <button 
                  className="rounded-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-[237px]"
                  style={{
                    height: '43px',
                    backgroundColor: '#FF0A0A',
                    color: '#FFFFFF',
                    opacity: 1,
                    borderRadius: '16px',
                    border: '1px solid white',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    fontSize: 'clamp(18px, 3vw, 24px)',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                  }}
                >
                  Contact Us <span>&gt;</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Charging Features Section */}
      <section className="bg-[#0D120E] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-[#E60000] text-xs sm:text-sm uppercase tracking-wider mb-2">Key Features</p>
            <h2 
              className="text-white mb-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(20px, 4vw, 32px)',
                lineHeight: '100%',
                letterSpacing: '0%',
                width: '394px',
                maxWidth: '100%',
                height: 'auto',
                minHeight: '39px',
                opacity: 1,
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              Smart Charging Features
            </h2>
            <p 
              className="mx-auto px-4"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: 'clamp(14px, 3vw, 24px)',
                lineHeight: '120%',
                letterSpacing: '0%',
                textAlign: 'center',
                width: '709px',
                maxWidth: '100%',
                height: 'auto',
                minHeight: '29px',
                opacity: 1,
                color: '#CCCCCC',
              }}
            >
              Our charging solutions come packed with smart features for a seamless charging experience.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { 
                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
                title: "Mobile App", 
                desc: "Control and monitor charging from your smartphone" 
              },
              { 
                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                title: "Cloud Connected", 
                desc: "Real-time monitoring and updates" 
              },
              { 
                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
                title: "Secure Payment", 
                desc: "Multiple secure payment options" 
              },
              { 
                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
                title: "Smart Features", 
                desc: "Automated load balancing and scheduling" 
              },
              { 
                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>,
                title: "Fast Charging", 
                desc: "Up to 350kW DC fast charging" 
              },
              { 
                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
                title: "Easy Location", 
                desc: "Find nearest charging stations" 
              },
              { 
                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                title: "24/7 Support", 
                desc: "Round-the-clock customer assistance" 
              },
              { 
                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.175-.093.28-.238.28-.461v-1.566c0-1.055-.895-2-2-2H9.5c-1.055 0-2 .945-2 2v1.566c0 .223.105.368.28.461a1.724 1.724 0 002.573-1.066zM6 18v-2a4 4 0 018 0v2M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
                title: "Flexible Plans", 
                desc: "Choose plans that suit your needs" 
              },
            ].map((feature, index) => (
              <div 
                key={index} 
                className="p-4 sm:p-6 mx-auto"
                style={{
                  width: '305px',
                  maxWidth: '100%',
                  height: 'auto',
                  minHeight: '152px',
                  borderRadius: '28px',
                  border: '1px solid #FFFBFB',
                  backgroundColor: '#150C0C',
                }}
              >
                <div className="text-[#E60000] mb-3">{feature.icon}</div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-0">{feature.title}</h3>
                <p className="text-[#CCCCCC] text-sm sm:text-base">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Support Section */}
      <section className="bg-[#0D120E] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <p className="text-[#E60000] text-xs sm:text-sm uppercase tracking-wider mb-2">Customer Support</p>
              <h2 
                className="text-white mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 800,
                  fontSize: 'clamp(24px, 4.5vw, 36px)',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  width: '433px',
                  maxWidth: '100%',
                  height: 'auto',
                  minHeight: '44px',
                  opacity: 1,
                }}
              >
                We're Here to Help You
              </h2>
              <p className="text-[#CCCCCC] text-sm sm:text-base md:text-lg mb-8 sm:mb-10">
                Our dedicated support team is available 24/7 to assist you with any queries or issues you might have.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {[
                  { title: "24/7 Support", desc: "Round-the-clock assistance" },
                  { title: "Quick Response", desc: "Average response time under 2 minutes" },
                  { title: "Expert Team", desc: "Trained technical support staff" },
                  { title: "Multiple Channels", desc: "Phone, email, and in-app support" },
                ].map((support, index) => (
                  <div 
                    key={index} 
                    className="bg-[#150C0C] rounded-4xl p-4 sm:p-6"
                    style={{
                      border: '0.5px solid #FFFBFB',
                      width: '100%',
                      height: 'auto',
                      minHeight: '120px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{support.title}</h3>
                    <p className="text-[#CCCCCC] text-sm sm:text-base leading-tight">{support.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative mx-auto max-w-full">
              <div 
                className="bg-[#2C2C2C] overflow-hidden relative mx-auto"
                style={{
                  width: '674px',
                  maxWidth: '100%',
                  height: 'auto',
                  aspectRatio: '674 / 450',
                  borderRadius: '56px',
                  opacity: 1,
                }}
          >
            <Image
                  src="/hand.png"
                  alt="Customer Support"
                  fill
                  className="object-cover"
                  style={{ borderRadius: '56px' }}
                />
              </div>
              <div 
                className="hidden sm:flex absolute right-4 sm:right-8 bottom-4 sm:bottom-8 items-center gap-2 p-3 sm:p-4"
                style={{
                  width: 'clamp(200px, 40vw, 268px)',
                  minHeight: '80px',
                  borderRadius: '28px',
                  backgroundColor: '#E91919B0',
                  boxShadow: '7px 7px 10px 0px #FFFBFBC7',
                  opacity: 1,
                  bottom: '-16px',
                }}
              >
                <svg className="w-6 h-6 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <div className="text-white">
                  <div className="font-bold text-sm">98% Satisfaction</div>
                  <div className="text-xs">Customer Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Get Started Section */}
      <section className="bg-[#0D120E] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <Image 
              src="/Lamp_light.png" 
              alt="Light bulb" 
              width={48} 
              height={48}
              className="w-12 h-12"
            />
          </div>
          <h2 
            className="text-white mb-2 sm:mb-6 text-xl sm:text-2xl md:text-3xl lg:text-4xl"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(20px, 4vw, 32px)',
              lineHeight: '100%',
              letterSpacing: '0%',
              width: '344px',
              maxWidth: '100%',
              height: 'auto',
              minHeight: '39px',
              opacity: 1,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Ready to Get Started?
          </h2>
          <p className="text-[#CCCCCC] text-sm sm:text-base md:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto">
            Contact us today to discuss your EV charging needs and find the perfect solution
            <br /> for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <button 
              className="rounded-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-[237px]"
              style={{
                height: '43px',
                backgroundColor: '#FF0A0A',
                color: '#FFFFFF',
                opacity: 1,
                borderRadius: '16px',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(18px, 3vw, 24px)',
                lineHeight: '100%',
                letterSpacing: '0%',
                border: '1px solid #FFFFFF',
              }}
            >
              Contact Sales <span>&gt;</span>
            </button>
            <button 
              className="flex items-center justify-center gap-2 transition-colors w-full sm:w-[210px]"
              style={{
                height: '43px',
                borderRadius: '16px',
                border: '1px solid',
                borderColor: '#FFFBFB',
                backgroundColor: '#FFFBFB',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(18px, 3vw, 24px)',
                lineHeight: '100%',
                letterSpacing: '0%',
                opacity: 1,
                color: '#1A1A1A',
              }}
            >
              View Pricing <span>&gt;</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D120E] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#2C2C2C]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
            {/* Logo & Mission */}
            <div>
              <div className="mb-4">
                <Image
                  src="/logo-removebg-preview.png" 
                  alt="DAVAS EV CHARGE" 
                  width={300} 
                  height={120}
                  className="h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 w-auto"
                />
              </div>
              <p className="text-[#CCCCCC] text-sm sm:text-base mb-6">
                Leading the charge in sustainable transportation with innovative EV charging solutions.
              </p>
              <div className="flex gap-1">
                <a href="#" className="w-8 h-8 flex items-center justify-center text-white hover:text-[#E60000] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="w-8 h-8 flex items-center justify-center text-white hover:text-[#E60000] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="#" className="w-8 h-8 flex items-center justify-center text-white hover:text-[#E60000] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="w-8 h-8 flex items-center justify-center text-white hover:text-[#E60000] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Services</h3>
              <ul className="space-y-2">
                {["Home Charging", "Business Solutions", "Public Charging", "Fleet Management"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[#CCCCCC] text-sm sm:text-base hover:text-[#E60000] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2">
                {["About us", "Partner With Us", "Services", "Contact"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[#CCCCCC] text-sm sm:text-base hover:text-[#E60000] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2">
                {["Privacy Policy", "Terms Of Services"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[#CCCCCC] text-sm sm:text-base hover:text-[#E60000] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-[#2C2C2C] pt-6 sm:pt-4">
            <p className="text-[#CCCCCC] text-sm sm:text-base text-center">
              2025 DabasEV .All right reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
