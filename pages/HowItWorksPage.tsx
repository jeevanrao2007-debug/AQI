
import React from 'react';

export const HowItWorksPage: React.FC = () => {
  const steps = [
    {
      title: "Data Collection",
      description: "Thousands of high-precision sensors across India collect air quality metrics every minute.",
      icon: "📡"
    },
    {
      title: "Public API Gateway",
      description: "Sensor data is transmitted securely to our national cloud gateway for validation.",
      icon: "🔒"
    },
    {
      title: "Real-time Processing",
      description: "Google Cloud Functions process the raw metrics using standardized AQI logic for accuracy.",
      icon: "⚡"
    },
    {
      title: "Intelligent Analysis",
      description: "BigQuery stores and analyzes historical trends while Gemini AI generates localized advisories.",
      icon: "🧠"
    }
  ];

  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">How IndiaAQ Works</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A seamless cloud infrastructure built to deliver reliable air quality data to millions in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
              <div className="text-5xl mb-6">{step.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-lg border border-slate-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Our Architecture</h2>
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-grow space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold">1</div>
                  <div>
                    <h4 className="font-bold text-slate-900">Edge Monitoring</h4>
                    <p className="text-slate-600 text-sm">IoT sensors at city and locality levels transmit PM2.5, PM10, NO2, and Ozone levels.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold">2</div>
                  <div>
                    <h4 className="font-bold text-slate-900">Cloud Data Warehouse</h4>
                    <p className="text-slate-600 text-sm">BigQuery allows for massive-scale spatial analysis, enabling us to pinpoint pollution hotspots across India.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold">3</div>
                  <div>
                    <h4 className="font-bold text-slate-900">Push Notifications</h4>
                    <p className="text-slate-600 text-sm">Firebase Cloud Messaging alerts users when AQI levels in their saved locations cross safety thresholds.</p>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/3 bg-slate-900 rounded-xl p-6 text-emerald-400 font-mono text-xs">
                <p className="mb-2">// Sample Backend Processing</p>
                <p className="text-white">fetch('/api/v1/sensors')</p>
                <p>.then(data => calculateAQI(data))</p>
                <p>.then(res => BigQuery.insert(res))</p>
                <p>.then(res => FCM.send(res.alert))</p>
                <p className="mt-4 text-slate-500">// Result: High Precision Intelligence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
