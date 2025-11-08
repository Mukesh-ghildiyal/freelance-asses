'use client';

import { Button } from "@/components/ui/button";
import Image from 'next/image';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative flex py-6 md:py-10 justify-center overflow-hidden mx-auto"
      style={{
        width: '1544px',
        height: 'auto',
        minHeight: '535px',
        maxWidth: '100%',
        opacity: 1,
      }}
    >
      {/* Gradient Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(182.33deg, rgba(255, 10, 10, 0.68) 21.73%, rgba(6, 11, 7, 0.97) 47.43%)'
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center pt-0 pb-10">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 border-2 border-primary mb-8 animate-pulse relative">
          <Image 
            src="/Fire_alt_light.png" 
            alt="Lightning" 
            width={40} 
            height={40}
            className="w-20 h-20 object-contain relative z-10"
            style={{ position: 'relative' }}
            unoptimized
          />
        </div>

        {/* Heading */}
        <h1 
          className="mb-4 md:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
          style={{
            fontFamily: 'Instrument Sans, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(24px, 5vw, 48px)',
            lineHeight: '100%',
            letterSpacing: '0%',
            width: '516px',
            maxWidth: '100%',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Charging Solutions for
          <br />
          <span 
            style={{
              color: '#FF0B0B',
              fontFamily: 'Instrument Sans, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(24px, 5vw, 48px)',
              lineHeight: '100%',
              letterSpacing: '0%',
              width: '258px',
              maxWidth: '100%',
              height: 'auto',
              minHeight: '59px',
              display: 'inline-block',
              marginTop: '8px',
            }}
          >
            Every Need
          </span>
        </h1>

        {/* Subtitle */}
        <p 
          className="mb-6 md:mb-10 mx-auto px-4"
          style={{
            fontFamily: 'Instrument Sans, sans-serif',
            fontWeight: 400,
            fontSize: 'clamp(14px, 3vw, 24px)',
            lineHeight: '120%',
            letterSpacing: '0%',
            width: '843px',
            maxWidth: '100%',
            height: 'auto',
            minHeight: '29px',
            opacity: 1,
            color: '#CCCCCC',
          }}
        >
          From home charging to commercial installations, we offer comprehensive EV
          <br className="hidden md:block" />
          {' '}charging solutions tailored to your requirements.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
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
            Contact Us <span>&gt;</span>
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
            Partner with us <Image src="/Waterfall_light@2x.png" alt=">" width={16} height={16} className="inline-block" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

