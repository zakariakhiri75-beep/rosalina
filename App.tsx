
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AIConsultant from './components/AIConsultant';
import FlavorStats from './components/FlavorStats';
import LocationFinder from './components/LocationFinder';
import { FLAVORS } from './constants';

const App: React.FC = () => {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="min-h-screen selection:bg-rosalinda/30">
      <Navbar />
      <Hero />

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-rosalinda/10 rounded-[60px] blur-2xl group-hover:bg-rosalinda/20 transition-all duration-700"></div>
              <img 
                src="https://images.unsplash.com/photo-1576506296288-55bb62b4f69d?auto=format&fit=crop&w=1000&q=80" 
                alt="Our Story" 
                className="relative rounded-[60px] shadow-2xl object-cover w-full h-[600px]"
              />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-8 italic serif text-gray-900 leading-tight">Born from a passion <br /> for pure ingredients.</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Rosalinda started in a tiny kitchen with one goal: to redefine what ice cream could be. No artificial additives, no corners cut. Just pure, organic milk, farm-fresh fruit, and a lot of imagination.
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Today, we continue to experiment with bold new profiles while honoring the classics. Every batch is tasted by our master churner to ensure perfection in every pint.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-bold text-rosalinda mb-1 italic serif">100%</h4>
                  <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Organic Milk</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-rosalinda mb-1 italic serif">24h</h4>
                  <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Slow Churned</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flavor Menu */}
      <section id="menu" className="py-24 bg-ice-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
            <div>
              <h2 className="text-5xl font-bold mb-4 italic serif text-gray-900">Current Collection</h2>
              <p className="text-xl text-gray-600 font-light">Available this season at all Rosalinda locations.</p>
            </div>
            <div className="flex space-x-2">
              <span className="px-4 py-2 rounded-full bg-white text-gray-600 text-sm font-medium border border-gray-100 shadow-sm cursor-pointer hover:bg-rosalinda hover:text-white transition-all">All</span>
              <span className="px-4 py-2 rounded-full bg-white text-gray-600 text-sm font-medium border border-gray-100 shadow-sm cursor-pointer hover:bg-rosalinda hover:text-white transition-all">Classic</span>
              <span className="px-4 py-2 rounded-full bg-white text-gray-600 text-sm font-medium border border-gray-100 shadow-sm cursor-pointer hover:bg-rosalinda hover:text-white transition-all">Vegan</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {FLAVORS.map((flavor) => (
              <div key={flavor.id} className="group bg-white rounded-[40px] p-6 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-pink-50">
                <div className="relative overflow-hidden rounded-[30px] mb-6 aspect-square">
                  <img src={flavor.image} alt={flavor.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600 shadow-sm">
                    {flavor.category}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900">{flavor.name}</h3>
                <p className="text-gray-500 font-light leading-relaxed mb-6">{flavor.description}</p>
                <div className="flex items-center justify-between mt-auto">
                   <div className="w-8 h-8 rounded-full shadow-inner" style={{ backgroundColor: flavor.color }}></div>
                   <button className="text-rosalinda font-bold tracking-widest text-sm uppercase hover:underline underline-offset-8">Learn More</button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <FlavorStats />
            </div>
            <div className="bg-rosalinda p-12 rounded-[50px] text-white shadow-2xl">
              <h3 className="text-3xl font-bold mb-4 italic serif">Scoop of the Month</h3>
              <p className="mb-8 opacity-90 leading-relaxed font-light">Join our club and get a free scoop of our special 'Honey Lavender' during your first visit!</p>
              {!subscribed ? (
                <div className="flex space-x-2">
                  <input type="email" placeholder="Email" className="flex-1 px-6 rounded-2xl text-gray-900 focus:outline-none" />
                  <button onClick={() => setSubscribed(true)} className="bg-white text-rosalinda px-6 py-4 rounded-2xl font-bold hover:bg-opacity-95 transition-all">Join</button>
                </div>
              ) : (
                <p className="bg-white/20 p-4 rounded-2xl text-center font-bold">Welcome to the family! 🍦</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <AIConsultant />

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-5xl font-bold mb-12 italic serif text-gray-900">Visit Rosalinda</h2>
              <div className="space-y-10">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-rosalinda/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-rosalinda" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Flagship Scoop Shop</h4>
                    <p className="text-gray-500">123 Velvet Boulevard, Suite 400<br />Artisanal District, NY 10001</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-rosalinda/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-rosalinda" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Working Hours</h4>
                    <p className="text-gray-500">Mon - Fri: 12 PM – 10 PM<br />Sat - Sun: 11 AM – 11 PM</p>
                  </div>
                </div>

                <LocationFinder />
              </div>
            </div>
            
            <div className="relative h-[650px] rounded-[50px] overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1544333346-64e4fe182547?auto=format&fit=crop&w=1000&q=80" 
                alt="Shop Interior" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-rosalinda/20 mix-blend-multiply"></div>
              <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-white/50">
                <p className="text-rosalinda font-bold mb-2 italic serif text-2xl">Ready for a Scoop?</p>
                <p className="text-gray-600 text-sm mb-4">We're officially launching our delivery service next week! Subscribe above to be the first to know.</p>
                <button className="text-rosalinda font-bold border-b-2 border-rosalinda hover:text-pink-700 transition-colors">Learn more about our shipping</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tighter text-rosalinda italic mb-8">Rosalinda</h1>
          <div className="flex justify-center space-x-12 mb-12">
            <a href="#" className="text-gray-400 hover:text-rosalinda transition-colors font-medium tracking-widest uppercase text-xs">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-rosalinda transition-colors font-medium tracking-widest uppercase text-xs">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-rosalinda transition-colors font-medium tracking-widest uppercase text-xs">TikTok</a>
            <a href="#" className="text-gray-400 hover:text-rosalinda transition-colors font-medium tracking-widest uppercase text-xs">LinkedIn</a>
          </div>
          <p className="text-gray-400 text-sm font-light">
            © 2024 Rosalinda Artisanal Ice Cream. Optimized for Google Search. <br />
            Designed with love for ice cream enthusiasts everywhere.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
