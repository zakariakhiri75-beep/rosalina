
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <button onClick={() => scrollToSection('menu')} className="text-sm font-medium hover:text-rosalinda transition-colors tracking-widest uppercase">Flavors</button>
          <button onClick={() => scrollToSection('about')} className="text-sm font-medium hover:text-rosalinda transition-colors tracking-widest uppercase">Our Story</button>
        </div>
        
        <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <h1 className="text-3xl font-bold tracking-tighter text-rosalinda italic">Rosalinda</h1>
        </div>

        <div className="flex items-center space-x-8">
          <button onClick={() => scrollToSection('matchmaker')} className="text-sm font-medium hover:text-rosalinda transition-colors tracking-widest uppercase">Matchmaker</button>
          <button onClick={() => scrollToSection('contact')} className="text-sm font-medium bg-rosalinda text-white px-5 py-2 rounded-full hover:bg-opacity-90 transition-all shadow-md">Find Us</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
