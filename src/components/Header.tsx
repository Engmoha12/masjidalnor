'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, HeartHandshake, MapPin } from 'lucide-react';

export default function Header() {
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative w-full overflow-hidden bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white shadow-xl">
      {/* Decorative Islamic Geometric Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffc107_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Decorative Star Gradients */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-navy-400/20 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo & Title */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="p-3.5 bg-gradient-to-br from-amber-300 to-amber-500 rounded-2xl shadow-lg shadow-amber-500/20 text-navy-950 hover:scale-105 transition-transform duration-300">
            <HeartHandshake className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-wide font-sans flex items-center justify-center md:justify-start gap-2">
              Masjid <span className="text-amber-400 font-extrabold">Al-Noor</span>
            </h1>
            <p className="text-navy-200 text-sm md:text-base mt-1 flex items-center justify-center md:justify-start gap-1.5 font-light">
              <MapPin className="w-3.5 h-3.5 text-amber-500" /> Sadaqa & Donation Tracking Hub
            </p>
          </div>
        </div>

        {/* Live Status Board */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Live Clock Card */}
          <div className="flex items-center gap-2.5 px-4 py-2 bg-navy-900/60 backdrop-blur-md rounded-xl border border-navy-700/50 shadow-inner">
            <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
            <div className="text-right">
              <div className="text-[10px] text-navy-300 uppercase tracking-widest font-semibold">Local Time</div>
              <div className="text-sm font-mono font-bold text-amber-300 min-w-[85px]">{timeString || '00:00:00 AM'}</div>
            </div>
          </div>

          {/* Today's Date Card */}
          <div className="flex items-center gap-2.5 px-4 py-2 bg-navy-900/60 backdrop-blur-md rounded-xl border border-navy-700/50 shadow-inner">
            <Calendar className="w-4 h-4 text-amber-400" />
            <div className="text-right">
              <div className="text-[10px] text-navy-300 uppercase tracking-widest font-semibold">Current Date</div>
              <div className="text-sm font-bold text-white">
                {new Date().toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Wave Divider at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-300" />
    </header>
  );
}
