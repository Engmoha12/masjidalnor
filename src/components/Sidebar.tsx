'use client';

import React, { useState } from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  ListOrdered,
  FileBarChart,
  Settings,
  Menu,
  X,
  HeartHandshake,
  MapPin,
} from 'lucide-react';

export type ViewType = 'dashboard' | 'register' | 'list' | 'statement' | 'settings';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  donationCount: number;
}

export default function Sidebar({ activeView, onViewChange, donationCount }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      id: 'dashboard' as ViewType,
      label: 'Dashboard Overview',
      icon: LayoutDashboard,
      description: 'Progress & statistics charts',
    },
    {
      id: 'register' as ViewType,
      label: 'Register Donation',
      icon: PlusCircle,
      description: 'Form submission entries',
    },
    {
      id: 'list' as ViewType,
      label: 'Donations List',
      icon: ListOrdered,
      description: 'Historical contribution log',
      badge: donationCount > 0 ? donationCount : undefined,
    },
    {
      id: 'statement' as ViewType,
      label: 'Financial Statement',
      icon: FileBarChart,
      description: 'Detailed audit ledger',
    },
    {
      id: 'settings' as ViewType,
      label: 'Campaign Settings',
      icon: Settings,
      description: 'Fundraising goal editor',
    },
  ];

  const handleSelect = (viewId: ViewType) => {
    onViewChange(viewId);
    setIsOpen(false); // Close mobile sidebar on select
  };

  return (
    <>
      {/* Mobile Top Header (Sticky) */}
      <div className="lg:hidden flex items-center justify-between bg-navy-950 text-white px-4 py-4 sticky top-0 z-40 border-b border-navy-800 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-gradient-to-br from-amber-300 to-amber-500 rounded-xl text-navy-950 font-bold shadow-sm">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide">
              Masjid <span className="text-amber-400">Al-Noor</span>
            </h1>
            <p className="text-[10px] text-navy-300 font-light flex items-center gap-0.5">
              <MapPin className="w-2.5 h-2.5 text-amber-500" /> Sadaqa Hub
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-navy-100 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-lg hover:bg-navy-900 transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar navigation container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white border-r border-navy-900/40 flex flex-col justify-between transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-screen ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand/Header (Desktop Only) */}
        <div className="hidden lg:block px-6 py-8 border-b border-navy-900/50">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-amber-300 to-amber-500 rounded-2xl text-navy-950 font-extrabold shadow-md shadow-amber-500/10">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-wider">
                Masjid <span className="text-amber-400">Al-Noor</span>
              </h1>
              <p className="text-[11px] text-navy-300 font-light mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-amber-500" /> Sadaqa Tracking Hub
              </p>
            </div>
          </div>
        </div>

        {/* Menu Items (Centered Scrolling area) */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <span className="block text-[10px] text-navy-400 uppercase tracking-widest font-bold px-3 mb-4">
            Navigation Menu
          </span>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-2xl border transition-all duration-200 text-left cursor-pointer group ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500/10 to-amber-500/5 border-amber-500/30 text-amber-300 font-semibold'
                    : 'bg-transparent border-transparent text-navy-200 hover:text-white hover:bg-navy-900/40'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`p-2 rounded-xl transition-colors shrink-0 ${
                      isSelected
                        ? 'bg-amber-400 text-navy-950 shadow-md shadow-amber-400/15'
                        : 'bg-navy-900/50 text-navy-300 group-hover:text-white group-hover:bg-navy-800'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm truncate">{item.label}</div>
                    <div className="text-[10px] text-navy-400 font-light truncate group-hover:text-navy-300 mt-0.5">
                      {item.description}
                    </div>
                  </div>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-lg ${
                      isSelected
                        ? 'bg-amber-400 text-navy-950'
                        : 'bg-navy-800 text-navy-300 group-hover:bg-navy-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer profile/stamp section */}
        <div className="p-6 border-t border-navy-900/50 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-navy-800 border border-navy-700 flex items-center justify-center font-bold text-amber-400 text-sm">
              AN
            </div>
            <div>
              <div className="text-xs font-bold">Admin Portal</div>
              <div className="text-[10px] text-navy-400 font-light">masjidalnoor@support.org</div>
            </div>
          </div>
          <div className="text-[9px] text-navy-500 font-light text-center border-t border-navy-900/20 pt-3">
            Sadaqa Tracking Hub v1.1
          </div>
        </div>
      </aside>
    </>
  );
}
