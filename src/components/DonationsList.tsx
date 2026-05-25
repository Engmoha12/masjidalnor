'use client';

import React, { useState } from 'react';
import { Donation } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Search, ChevronDown, ChevronUp, User, Phone, Mail, FileText, Heart, Gift } from 'lucide-react';

interface DonationsListProps {
  donations: Donation[];
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  loading: boolean;
}

export default function DonationsList({
  donations,
  searchQuery,
  setSearchQuery,
  loading,
}: DonationsListProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Helper to determine the badge color & label
  const getDonorBadge = (amount: number) => {
    if (amount >= 1000) {
      return {
        label: 'Gold Sponsor',
        classes: 'bg-amber-100 text-amber-800 border-amber-200',
      };
    } else if (amount >= 250) {
      return {
        label: 'Silver Sponsor',
        classes: 'bg-slate-100 text-slate-800 border-slate-200',
      };
    } else {
      return {
        label: 'Generous Donor',
        classes: 'bg-emerald-50 text-emerald-800 border-emerald-100',
      };
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-md p-6 md:p-8 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-navy-800 tracking-tight flex items-center gap-2">
            Recent Contributions
          </h2>
          <p className="text-sm text-slate-500 font-light mt-1">
            Browse through the latest community donations. Click a card to expand details.
          </p>
        </div>

        {/* Real-time search filter */}
        <div className="relative w-full sm:w-64">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border-2 border-slate-200 rounded-xl text-sm focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 transition-colors"
          />
        </div>
      </div>

      {/* Main donations list content */}
      <div className="flex-1 overflow-y-auto max-h-[500px] pr-1 space-y-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400">
            <svg className="animate-spin h-8 w-8 text-navy-800" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="text-sm font-medium">Fetching contributions...</span>
          </div>
        ) : donations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-200">
            <div className="p-4 bg-amber-50 rounded-full text-amber-500 mb-4">
              <Gift className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-navy-800 text-base">No contributions found</h3>
            <p className="text-xs text-slate-500 max-w-[280px] mt-1 font-light">
              {searchQuery
                ? `No donations match the name "${searchQuery}". Try editing your query.`
                : 'Be the first to register a new contribution! Fill in the registration form.'}
            </p>
          </div>
        ) : (
          donations.map((donation) => {
            const isExpanded = expandedIds.includes(donation.id);
            const badge = getDonorBadge(donation.amount);

            return (
              <div
                key={donation.id}
                onClick={() => toggleExpand(donation.id)}
                className={`group border rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer ${
                  isExpanded
                    ? 'border-navy-800 bg-navy-50/5 shadow-sm'
                    : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50/30'
                }`}
              >
                {/* Collapsed view header row */}
                <div className="p-4 flex items-center justify-between gap-4 select-none">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 bg-slate-100 group-hover:bg-white text-navy-800 rounded-xl transition-colors shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-navy-800 text-sm truncate pr-2 group-hover:text-navy-950 transition-colors">
                        {donation.donorName}
                      </div>
                      <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                        {formatDate(donation.date)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="font-extrabold text-navy-800 text-base">
                        {formatCurrency(donation.amount)}
                      </div>
                      <span
                        className={`inline-block px-2 py-0.5 border text-[9px] font-bold rounded-md mt-0.5 tracking-wide ${badge.classes}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="text-slate-400 group-hover:text-slate-600 transition-colors">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expandable row content */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-100 text-xs text-slate-600 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in bg-white/60">
                    {/* Donor contact info */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-navy-800 uppercase tracking-wider text-[10px] mb-1.5 flex items-center gap-1">
                        Contact Details
                      </h4>
                      <div className="flex items-center gap-2.5 text-slate-500 font-medium">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {donation.donorPhone ? (
                          <a
                            href={`tel:${donation.donorPhone}`}
                            className="hover:underline hover:text-navy-800"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {donation.donorPhone}
                          </a>
                        ) : (
                          <span className="italic text-slate-400 font-light">No phone number registered</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2.5 text-slate-500 font-medium">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {donation.donorEmail ? (
                          <a
                            href={`mailto:${donation.donorEmail}`}
                            className="hover:underline hover:text-navy-800"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {donation.donorEmail}
                          </a>
                        ) : (
                          <span className="italic text-slate-400 font-light">No email registered</span>
                        )}
                      </div>
                    </div>

                    {/* Donor notes / message */}
                    <div>
                      <h4 className="font-bold text-navy-800 uppercase tracking-wider text-[10px] mb-1.5 flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" /> Message / Notes
                      </h4>
                      {donation.notes ? (
                        <blockquote className="p-2.5 bg-slate-50 rounded-xl border-l-4 border-amber-400 italic text-slate-500 font-light leading-relaxed">
                          "{donation.notes}"
                        </blockquote>
                      ) : (
                        <span className="italic text-slate-400 font-light block mt-1.5">No message attached</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Decorative footer details */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1">
          <Heart className="w-3 h-3 text-rose-400 animate-pulse fill-rose-400" /> May Allah accept all your deeds
        </span>
        <span>Showing {donations.length} records</span>
      </div>
    </div>
  );
}
