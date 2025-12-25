
import React, { useState } from 'react';
import { findShopLocation } from '../services/geminiService';

const LocationFinder: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{ text: string, links: any[] } | null>(null);

  const handleFind = async () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const result = await findShopLocation(position.coords.latitude, position.coords.longitude);
          setData(result);
          setLoading(false);
        },
        async () => {
          const result = await findShopLocation();
          setData(result);
          setLoading(false);
        }
      );
    } else {
      const result = await findShopLocation();
      setData(result);
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-xl border border-pink-50">
      <h3 className="text-2xl font-bold mb-4 italic serif text-gray-900">Live Store Locator</h3>
      <p className="text-gray-500 mb-8 font-light leading-relaxed">
        Let our AI concierge find the closest way for you to taste Rosalinda.
      </p>
      
      {!data ? (
        <button 
          onClick={handleFind}
          disabled={loading}
          className="w-full bg-rosalinda text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-opacity-90 disabled:opacity-50 transition-all flex justify-center items-center"
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : 'Search Nearby Shops'}
        </button>
      ) : (
        <div className="animate-fade-in">
          <div className="prose prose-pink text-sm text-gray-600 mb-6">
            {data.text}
          </div>
          <div className="space-y-3">
            {data.links.map((link: any, i: number) => (
              <a 
                key={i} 
                href={link.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block p-4 rounded-2xl bg-pink-50 text-rosalinda font-semibold hover:bg-rosalinda hover:text-white transition-all text-center"
              >
                View on Google Maps: {link.title || 'Visit Shop'}
              </a>
            ))}
          </div>
          <button 
            onClick={() => setData(null)}
            className="w-full mt-4 text-xs text-gray-400 hover:text-rosalinda transition-colors uppercase tracking-widest font-bold"
          >
            Reset Search
          </button>
        </div>
      )}
    </div>
  );
};

export default LocationFinder;
