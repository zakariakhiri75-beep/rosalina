
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { POPULARITY_DATA, FLAVORS } from '../constants';

const FlavorStats: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-pink-50">
      <h3 className="text-2xl font-bold mb-6 italic serif text-gray-800">What's Trending This Week</h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={POPULARITY_DATA}>
            <XAxis dataKey="name" hide />
            <YAxis hide />
            <Tooltip 
              cursor={{ fill: '#FFF5F7' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
            />
            <Bar dataKey="popularity" radius={[10, 10, 0, 0]}>
              {POPULARITY_DATA.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={FLAVORS.find(f => f.name === entry.name)?.color || '#D65A8D'} 
                  fillOpacity={0.8}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-4 text-sm text-gray-500 text-center italic">
        Real-time popularity based on our in-shop scoop count.
      </p>
    </div>
  );
};

export default FlavorStats;
