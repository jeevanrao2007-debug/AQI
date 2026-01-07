
import React from 'react';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">A National Mission for Breathable Air</h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              IndiaAQ is more than just a website; it is a critical component of India's national digital public infrastructure. Our mission is to democratize air quality data, ensuring that every citizen—from the busiest metropolis to the remotest village—has access to real-time, locality-wise intelligence.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              By combining high-precision IoT monitoring with the massive analytical power of Google Cloud and Gemini AI, we provide not just data, but actionable intelligence that saves lives and informs policy.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-black text-blue-700">5,000+</p>
                <p className="text-sm font-bold text-slate-500 uppercase">Monitoring Nodes</p>
              </div>
              <div>
                <p className="text-3xl font-black text-blue-700">100M+</p>
                <p className="text-sm font-bold text-slate-500 uppercase">Citizens Served</p>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -inset-4 bg-blue-100 rounded-3xl -rotate-2"></div>
             <img src="https://picsum.photos/600/600" alt="India AQ Vision" className="relative z-10 rounded-2xl shadow-2xl" />
          </div>
        </div>

        <div className="mt-32">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">The IndiaAQ Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             <ImpactItem 
               title="Public Health" 
               description="Real-time advisories have led to a 15% reduction in exposure-related respiratory incidents in pilot cities."
             />
             <ImpactItem 
               title="Policy Intelligence" 
               description="Our BigQuery-backed data provides authorities with the exact evidence needed to implement localized traffic and industrial regulations."
             />
             <ImpactItem 
               title="Open Data Ecosystem" 
               description="Our public APIs empower developers, NGOs, and researchers to build innovative solutions for air quality mitigation."
             />
          </div>
        </div>

        <div className="mt-32 bg-slate-50 rounded-3xl p-12 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Transparency & Trust</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-10">
            IndiaAQ operates under the highest standards of data integrity. All sensor calibrations and processing algorithms are peer-reviewed and published under the Open Government Data License.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <div className="px-6 py-3 bg-white rounded-full shadow-sm text-sm font-bold text-slate-700 border border-slate-200">Gov-Verified Sensors</div>
             <div className="px-6 py-3 bg-white rounded-full shadow-sm text-sm font-bold text-slate-700 border border-slate-200">ISO Certified Analysis</div>
             <div className="px-6 py-3 bg-white rounded-full shadow-sm text-sm font-bold text-slate-700 border border-slate-200">Real-time Public API</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ImpactItem: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="flex flex-col">
    <div className="w-12 h-1 px-0 bg-blue-700 mb-6"></div>
    <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-600 leading-relaxed text-sm">{description}</p>
  </div>
);
