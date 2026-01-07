
import React from 'react';
import { HEALTH_GUIDELINES } from '../constants';
import { AQICategory } from '../types';

export const HealthAdvisoryPage: React.FC = () => {
  const categories = [
    AQICategory.GOOD,
    AQICategory.MODERATE,
    AQICategory.POOR,
    AQICategory.SEVERE
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">National Health Advisory</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Standardized health guidelines based on AQI categories to help citizens minimize exposure risks.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((cat) => {
            const info = HEALTH_GUIDELINES[cat];
            return (
              <div key={cat} className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden transition-all hover:shadow-md">
                <div className={`py-6 px-8 flex flex-col sm:flex-row justify-between items-center ${info.bgColor}`}>
                  <h2 className={`text-2xl font-black uppercase tracking-widest ${info.color}`}>{cat}</h2>
                  <div className={`px-4 py-1 rounded-full text-sm font-bold bg-white/40 ${info.color}`}>
                    Official Standard
                  </div>
                </div>
                
                <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-4">General Impact</h3>
                    <p className="text-slate-600 leading-relaxed mb-6">{info.general}</p>
                    <div className="bg-slate-50 p-6 rounded-2xl">
                      <h4 className="font-bold text-slate-800 mb-3 text-sm uppercase">Recommended Actions</h4>
                      <ul className="space-y-2 text-slate-700 list-disc list-inside text-sm">
                        <li>Monitor real-time updates on IndiaAQ</li>
                        <li>Plan heavy activities during low-AQI hours</li>
                        <li>Keep indoor air clean with purifiers or plants</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <SegmentCard icon="👶" label="Children" text={info.children} />
                    <SegmentCard icon="👵" label="Elderly" text={info.elderly} />
                    <SegmentCard icon="🫁" label="Asthma Patients" text={info.asthma} />
                    <SegmentCard icon="🏃" label="General Public" text={info.general} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 p-8 bg-slate-900 rounded-3xl text-white">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-grow">
              <h2 className="text-2xl font-bold mb-4">Know Your Pollutants</h2>
              <p className="text-slate-400 mb-6">Air quality is determined by multiple pollutants. IndiaAQ monitors all major particulate matter and gases.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bold text-emerald-400">PM 2.5</h4>
                  <p className="text-xs text-slate-300">Fine particles that can enter the bloodstream. Primarily from combustion.</p>
                </div>
                <div>
                  <h4 className="font-bold text-emerald-400">NO₂</h4>
                  <p className="text-xs text-slate-300">Gaseous pollutant mainly from vehicle exhaust and power plants.</p>
                </div>
                <div>
                  <h4 className="font-bold text-emerald-400">O₃</h4>
                  <p className="text-xs text-slate-300">Ground-level ozone formed by chemical reactions between other pollutants.</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/3">
              <img src="https://picsum.photos/400/300?grayscale" alt="Clean Air" className="rounded-2xl opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SegmentCard: React.FC<{ icon: string; label: string; text: string }> = ({ icon, label, text }) => (
  <div className="border border-slate-100 p-6 rounded-2xl hover:bg-slate-50 transition-colors">
    <div className="text-2xl mb-3">{icon}</div>
    <h4 className="font-bold text-slate-900 text-sm mb-2 uppercase tracking-wide">{label}</h4>
    <p className="text-xs text-slate-600 leading-relaxed">{text}</p>
  </div>
);
