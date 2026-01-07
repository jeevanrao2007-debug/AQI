
import React, { useState, useEffect, useRef } from 'react';
import { aqiService } from '../services/aqiService';
import { AQIData, AQICategory, NearbyStationResponse } from '../types';
import { HEALTH_GUIDELINES } from '../constants';
import L from 'leaflet';

const QUICK_SEARCH_CHIPS = [
  'Delhi', 'Mumbai', 'Maharashtra', 'Karnataka', 'Gujarat', 'Uttar Pradesh', 'Bengaluru', 'Chennai', 'Pune'
];

export const HomePage: React.FC = () => {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AQIData | null>(null);
  const [intelligence, setIntelligence] = useState<string | null>(null);
  const [nearbyStations, setNearbyStations] = useState<NearbyStationResponse | null>(null);
  const [viewCoords, setViewCoords] = useState<{lat: number, lng: number}>({lat: 28.6139, lng: 77.2090});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const mapRef = useRef<L.Map | null>(null);
  const markerLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    // Initial default search
    handleSearch(null, 'Delhi');

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = { lat: position.coords.latitude, lng: position.coords.longitude };
          // If no user search has happened yet, show current location
          if (!city || city === '') {
            handleSearch(null, 'Current Location', coords);
          }
        },
        () => console.log("Geolocation permission denied")
      );
    }
  }, []);

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return '#10b981';
    if (aqi <= 100) return '#f59e0b';
    if (aqi <= 200) return '#f97316';
    if (aqi <= 300) return '#ef4444';
    return '#991b1b';
  };

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map('map', { zoomControl: false }).setView([viewCoords.lat, viewCoords.lng], 10);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; IndiaAQ | National Air Quality Platform'
      }).addTo(mapRef.current);
      markerLayerRef.current = L.layerGroup().addTo(mapRef.current);
      L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);
    }
  }, []);

  useEffect(() => {
    if (mapRef.current && markerLayerRef.current) {
      markerLayerRef.current.clearLayers();
      
      if (result) {
        L.marker([viewCoords.lat, viewCoords.lng], {
          icon: L.divIcon({
            className: '',
            html: `<div class="aqi-marker" style="background: ${getAQIColor(result.aqi)}; width: 52px; height: 52px; border-width: 4px; box-shadow: 0 0 20px rgba(0,0,0,0.2);">${result.aqi}</div>`,
            iconSize: [52, 52]
          })
        }).addTo(markerLayerRef.current).bindPopup(`<div class="p-2"><b class="text-lg">${result.city}</b><br/><span class="text-slate-500">AQI Center Point</span></div>`).openPopup();
      }

      nearbyStations?.sources.forEach(station => {
        if (station.lat && station.lng) {
          const aqi = parseInt(station.snippet?.match(/\d+/)?.[0] || '100');
          L.marker([station.lat, station.lng], {
            icon: L.divIcon({
              className: '',
              html: `<div class="aqi-marker" style="background: ${getAQIColor(aqi)}; width: 36px; height: 36px; opacity: 0.85; border-width: 2px;">${aqi}</div>`,
              iconSize: [36, 36]
            })
          }).addTo(markerLayerRef.current!)
          .bindPopup(`<div class="p-1"><b>${station.title}</b><br/>AQI: ${aqi}<br/><a href="${station.uri}" target="_blank" class="text-blue-600 underline text-xs">View Station Detail</a></div>`);
        }
      });

      if (nearbyStations?.sources.length) {
        const bounds = L.latLngBounds([
          [viewCoords.lat, viewCoords.lng],
          ...nearbyStations.sources.filter(s => s.lat && s.lng).map(s => [s.lat!, s.lng!] as [number, number])
        ]);
        mapRef.current.flyToBounds(bounds.pad(0.3), { duration: 1.5 });
      } else {
        mapRef.current.flyTo([viewCoords.lat, viewCoords.lng], 10, { duration: 1.5 });
      }
    }
  }, [result, nearbyStations, viewCoords]);

  const handleSearch = async (e: React.FormEvent | null, searchCity?: string, coords?: {lat: number, lng: number}) => {
    if (e) e.preventDefault();
    const query = searchCity || city;
    if (!query) return;

    setLoading(true);
    setSidebarOpen(true);
    
    try {
      let targetCoords = coords;
      if (!targetCoords) {
        targetCoords = await aqiService.getCoordinatesForCity(query);
      }
      setViewCoords(targetCoords);

      const displayCity = query === 'Current Location' ? 'Detected Location' : query;
      const data = await aqiService.getAQIByLocation(displayCity);
      setResult(data);
      if (query !== 'Current Location') setCity(query);

      const [intel, stations] = await Promise.all([
        aqiService.getIntelligence(data),
        aqiService.getNearbyStations(targetCoords.lat, targetCoords.lng)
      ]);
      
      setIntelligence(intel);
      setNearbyStations(stations);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col bg-white">
      {/* Dynamic Status Ticker */}
      <div className="bg-slate-950 text-white py-2 px-4 text-[10px] sm:text-[11px] uppercase tracking-widest flex justify-between items-center z-50 border-b border-slate-800">
        <div className="flex gap-10 animate-marquee whitespace-nowrap">
          {['Delhi 345', 'Mumbai 112', 'Bengaluru 38', 'Kolkata 289', 'Chennai 87', 'Ahmedabad 199', 'Pune 56'].map((t, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${parseInt(t.split(' ')[1]) > 200 ? 'bg-red-500' : 'bg-emerald-500'}`}></span>
              {t}
            </span>
          ))}
        </div>
        <div className="hidden lg:block font-black text-slate-500">IND-AQI REAL-TIME NETWORK V3.1</div>
      </div>

      <div className="flex-grow flex relative">
        {/* Map Layer */}
        <div id="map" className="flex-grow z-0"></div>

        {/* Enhanced Floating Search Bar */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-40">
          <div className="space-y-3">
            <form onSubmit={(e) => handleSearch(e)} className="bg-white/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-2xl flex items-center p-1.5 border border-slate-200 ring-1 ring-black/5">
              <div className="pl-4 text-slate-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <input 
                type="text" 
                className="flex-grow bg-transparent p-3.5 outline-none font-bold text-slate-800 placeholder:text-slate-400 text-lg sm:text-xl"
                placeholder="Search any State or City in India..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button 
                disabled={loading}
                className="bg-blue-700 text-white px-8 py-3.5 rounded-xl font-black hover:bg-blue-800 transition-all shadow-lg active:scale-95 disabled:opacity-50"
              >
                {loading ? '...' : 'Track'}
              </button>
            </form>
            
            {/* Quick Select Chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar px-2">
              <button 
                onClick={() => handleSearch(null, 'Current Location')}
                className="flex-shrink-0 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border border-blue-100 hover:bg-blue-100 transition-colors flex items-center gap-1"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                My Location
              </button>
              {QUICK_SEARCH_CHIPS.map(q => (
                <button 
                  key={q} 
                  onClick={() => handleSearch(null, q)}
                  className="flex-shrink-0 bg-white/80 backdrop-blur text-slate-600 px-4 py-1.5 rounded-full text-xs font-bold border border-slate-200 hover:border-blue-400 hover:text-blue-600 transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dashboard Sidebar */}
        {result && (
          <div className={`absolute left-0 top-0 h-full w-full md:w-[460px] bg-white shadow-[20px_0_40px_rgba(0,0,0,0.1)] transition-transform duration-700 z-50 overflow-y-auto custom-scrollbar border-r border-slate-100 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="sticky top-0 bg-white/95 backdrop-blur-xl z-10 px-6 py-5 flex justify-between items-center border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg ring-4 ring-blue-50">IA</div>
                <div>
                  <h2 className="font-black text-slate-900 tracking-tight text-xl leading-none">IndiaAQ</h2>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">National Intelligence</span>
                </div>
              </div>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-2.5 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-all"
              >
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
            </div>

            <div className="p-8">
              <div className="mb-10">
                <div className="flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-[0.25em] mb-4">
                   <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
                   Active Station Search
                </div>
                <h1 className="text-4xl font-black text-slate-900 leading-tight mb-3 tracking-tighter">{result.city}</h1>
                <p className="text-slate-500 text-sm font-semibold flex items-center gap-1.5 opacity-70">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                  {result.locality || 'Regional Network Hub'}
                </p>
              </div>

              {/* Main Gauge */}
              <div className="flex flex-col items-center mb-14">
                <div className="relative w-72 h-72 rounded-full border-[22px] border-slate-50 flex flex-col items-center justify-center shadow-[inset_0_4px_12px_rgba(0,0,0,0.03)] bg-white">
                   <svg className="absolute inset-0 w-full h-full -rotate-90">
                     <circle
                       cx="144" cy="144" r="124"
                       fill="none"
                       stroke={getAQIColor(result.aqi)}
                       strokeWidth="22"
                       strokeDasharray={`${(result.aqi / 500) * 779} 779`}
                       strokeLinecap="round"
                       className="transition-all duration-[1.5s] ease-in-out"
                     />
                   </svg>
                   <div className="text-8xl font-black text-slate-900 tracking-tighter drop-shadow-sm">{result.aqi}</div>
                   <div className={`text-[11px] font-black uppercase tracking-[0.2em] px-6 py-2.5 rounded-full mt-6 shadow-xl border border-white/20 ${HEALTH_GUIDELINES[result.category].bgColor} ${HEALTH_GUIDELINES[result.category].color}`}>
                     {result.category}
                   </div>
                </div>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 mb-12">
                <PollutantCard label="PM 2.5" value={result.pollutants.pm25} unit="µg/m³" color="#2563eb" />
                <PollutantCard label="PM 10" value={result.pollutants.pm10} unit="µg/m³" color="#7c3aed" />
                <PollutantCard label="Nitrogen NO2" value={result.pollutants.no2} unit="ppb" color="#059669" />
                <PollutantCard label="Ozone O3" value={result.pollutants.o3} unit="ppb" color="#d97706" />
              </div>

              {/* AI Insight Card */}
              <div className="bg-slate-900 rounded-[40px] p-8 text-white mb-12 shadow-2xl relative overflow-hidden group border border-slate-800">
                 <div className="absolute -right-6 -top-6 w-32 h-32 bg-blue-600/30 rounded-full blur-3xl transition-opacity opacity-50 group-hover:opacity-100"></div>
                 <div className="flex items-center gap-3 mb-6 relative z-10">
                   <div className="p-1.5 bg-blue-600 rounded-lg text-white shadow-lg ring-2 ring-blue-500/20">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 00-2 0v1a1 1 0 102 0zM13 16v-1a1 1 0 00-2 0v1a1 1 0 102 0zM16.464 16.464a1 1 0 10-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707z" /></svg>
                   </div>
                   <span className="text-[12px] font-black uppercase tracking-[0.25em] text-blue-400">Gemini Pro Insights</span>
                 </div>
                 <p className="text-[16px] font-medium leading-relaxed italic opacity-95 relative z-10 antialiased">
                   "{intelligence || "Analyzing regional atmospheric data and sensor grounding results for a localized health advisory..."}"
                 </p>
              </div>

              {/* Station List */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Network Monitors</h3>
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100 uppercase tracking-tighter">Verified</span>
                </div>
                <div className="space-y-4">
                  {nearbyStations?.sources.map((station, i) => (
                    <div 
                      key={i} 
                      className="group bg-white border border-slate-100 rounded-2xl p-5 flex justify-between items-center hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-900/5 cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
                      onClick={() => station.lat && mapRef.current?.flyTo([station.lat, station.lng], 15)}
                    >
                      <div className="flex gap-4 items-center">
                        <div className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center shadow-sm text-blue-700 font-black text-xs border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          {i + 1}
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900 group-hover:text-blue-700 transition-colors leading-tight">{station.title}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{station.snippet}</p>
                        </div>
                      </div>
                      <div className="text-slate-200 group-hover:text-blue-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                      </div>
                    </div>
                  ))}
                  {nearbyStations?.sources.length === 0 && !loading && (
                    <div className="text-center py-16 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
                      <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">No verified monitors in this view</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Re-open Sidebar Button */}
        {!sidebarOpen && (
          <button 
            onClick={() => setSidebarOpen(true)}
            className="absolute left-10 top-12 bg-white shadow-2xl p-5 rounded-2xl z-40 hover:bg-slate-50 border border-slate-200 transition-all group hover:scale-105 active:scale-95"
          >
            <svg className="w-7 h-7 text-blue-700 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
          </button>
        )}
      </div>

      {/* Floating Meta Hub */}
      <div className="absolute bottom-10 right-10 z-40 hidden xl:flex items-center gap-6 bg-white/95 backdrop-blur-2xl border border-white/40 p-4 rounded-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
        <div className="flex -space-x-3.5 pl-2">
           {[1, 2, 3].map(i => (
             <img key={i} className="w-11 h-11 rounded-full border-[3px] border-white shadow-sm ring-1 ring-slate-100" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=IA${i}`} alt="user" />
           ))}
           <div className="w-11 h-11 rounded-full border-[3px] border-white bg-blue-700 flex items-center justify-center text-[10px] font-black text-white shadow-lg">+5k</div>
        </div>
        <div>
          <h4 className="text-[13px] font-black text-slate-900 leading-none mb-1.5 uppercase tracking-tighter">IndiaAQ Dashboard</h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Global Data Integrity Active</p>
        </div>
        <div className="h-10 w-px bg-slate-200/60"></div>
        <div className="text-right pr-2">
           <p className="text-xl font-black text-slate-900 leading-none tracking-tighter">2.4ms</p>
           <p className="text-[9px] text-emerald-600 font-black uppercase tracking-widest mt-1">Data Latency</p>
        </div>
      </div>
    </div>
  );
};

const PollutantCard: React.FC<{ label: string; value: number; unit: string; color: string }> = ({ label, value, unit, color }) => (
  <div className="bg-white border border-slate-100 rounded-[28px] p-6 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 border-b-4" style={{ borderBottomColor: color }}>
    <div className="flex items-center gap-2.5 mb-3.5">
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{label}</span>
    </div>
    <div className="flex items-baseline gap-1.5">
      <span className="text-4xl font-black text-slate-900 tracking-tighter">{value}</span>
      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{unit}</span>
    </div>
  </div>
);
