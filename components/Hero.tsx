
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=2000&q=80" 
          alt="Ice Cream Background" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-white/90"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="block text-rosalinda font-semibold tracking-widest uppercase mb-4 animate-fade-in">Artisanal & Small Batch</span>
        <h2 className="text-6xl md:text-8xl font-black mb-6 leading-tight text-gray-900 drop-shadow-sm">
          A Love Letter to <br />
          <span className="italic serif text-rosalinda">Cold Delights</span>
        </h2>
        <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Crafted in the heart of the city, Rosalinda brings together the finest organic ingredients and daring flavor profiles for an unforgettable scoop.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button 
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-rosalinda text-white px-10 py-4 rounded-full text-lg font-medium shadow-xl hover:translate-y-[-2px] transition-all"
          >
            Explore Flavors
          </button>
          <button 
             onClick={() => document.getElementById('matchmaker')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-gray-900 border border-gray-200 px-10 py-4 rounded-full text-lg font-medium shadow-lg hover:bg-gray-50 transition-all"
          >
            AI Scoop Finder
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
