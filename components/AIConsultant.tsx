
import React, { useState } from 'react';
import { getScoopMatchmaker } from '../services/geminiService';
import { RecommendationResponse, Flavor } from '../types';
import { FLAVORS } from '../constants';

const AIConsultant: React.FC = () => {
  const [mood, setMood] = useState('');
  const [pref, setPref] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResponse | null>(null);

  const handleMatch = async () => {
    if (!mood || !pref) return;
    setLoading(true);
    const recommendation = await getScoopMatchmaker({ mood, preferences: pref });
    setResult(recommendation);
    setLoading(false);
  };

  const matchedFlavors = result?.suggestedFlavors.map(name => 
    FLAVORS.find(f => f.name.toLowerCase().includes(name.toLowerCase()))
  ).filter(Boolean) as Flavor[];

  return (
    <section id="matchmaker" className="py-24 bg-rosalinda bg-opacity-5">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6 italic serif text-gray-900">Scoop Matchmaker</h2>
            <p className="text-xl text-gray-600 mb-8 font-light">
              Can't decide? Let Rosalinda's AI Sommelier find your perfect match based on your current vibe.
            </p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">How's your mood?</label>
                <input 
                  type="text" 
                  placeholder="e.g., Whimsical, adventurous, or in need of comfort..."
                  className="w-full px-6 py-4 rounded-2xl border-2 border-white focus:border-rosalinda focus:outline-none bg-white shadow-sm transition-all"
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">Any cravings?</label>
                <input 
                  type="text" 
                  placeholder="e.g., Something nutty, floral, or dairy-free..."
                  className="w-full px-6 py-4 rounded-2xl border-2 border-white focus:border-rosalinda focus:outline-none bg-white shadow-sm transition-all"
                  value={pref}
                  onChange={(e) => setPref(e.target.value)}
                />
              </div>
              <button 
                onClick={handleMatch}
                disabled={loading}
                className="w-full bg-rosalinda text-white py-4 rounded-2xl text-lg font-bold shadow-xl hover:bg-opacity-90 disabled:opacity-50 transition-all flex justify-center items-center"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : 'Find My Perfect Scoop'}
              </button>
            </div>
          </div>

          <div className="relative">
            {result ? (
              <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-pink-100 animate-fade-in">
                <div className="flex justify-between items-start mb-6">
                  <span className="bg-rosalinda/10 text-rosalinda px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Recommended for You</span>
                  <button onClick={() => setResult(null)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <p className="text-gray-700 italic mb-8 leading-relaxed">"{result.reasoning}"</p>
                
                <div className="space-y-6">
                  {matchedFlavors.map(flavor => (
                    <div key={flavor.id} className="flex items-center space-x-4 p-4 rounded-3xl hover:bg-pink-50 transition-colors">
                      <img src={flavor.image} className="w-20 h-20 object-cover rounded-2xl shadow-md" alt={flavor.name} />
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">{flavor.name}</h4>
                        <p className="text-sm text-gray-500 line-clamp-1">{flavor.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[400px] flex items-center justify-center border-4 border-dashed border-gray-200 rounded-[40px] p-12 text-center">
                <div>
                  <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-rosalinda" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11 3a1 1 0 10-2 0 1 1 0 002 0zM4.5 5A1.5 1.5 0 003 6.5V18a1 1 0 001 1h12a1 1 0 001-1V6.5A1.5 1.5 0 0015.5 5h-11z" />
                    </svg>
                  </div>
                  <p className="text-gray-400">Share your mood to see your recommendations here.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;
