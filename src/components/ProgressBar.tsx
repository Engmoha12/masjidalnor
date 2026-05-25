'use client';

import React from 'react';
import { formatCurrency } from '@/lib/utils';
import { Award, Landmark, Sparkles, TrendingUp } from 'lucide-react';

interface ProgressBarProps {
  goalAmount: number;
  totalRaised: number;
  percentage: number;
  donationCount: number;
  lastUpdated?: string;
}

export default function ProgressBar({
  goalAmount,
  totalRaised,
  percentage,
  donationCount,
  lastUpdated,
}: ProgressBarProps) {
  // Cap percentage visual display at 100% but keep original number for text
  const displayPercentage = Math.min(percentage, 100);
  const remainingAmount = Math.max(goalAmount - totalRaised, 0);

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-md p-6 md:p-8 transition-all duration-300 hover:shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Campaign Active
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-navy-800 tracking-tight flex items-center gap-2">
            <Landmark className="w-6 h-6 text-navy-800" /> Sadaqa Jariyah Collection
          </h2>
          <p className="text-sm text-slate-500 font-light mt-1">
            "The example of those who spend their wealth in the way of Allah is like a seed of grain..." (2:261)
          </p>
        </div>

        {/* Dynamic Goal Stats */}
        <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 w-full md:w-auto">
          <div className="p-2.5 bg-navy-800 text-white rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Total Target</div>
            <div className="text-lg font-bold text-navy-800">{formatCurrency(goalAmount)}</div>
          </div>
        </div>
      </div>

      {/* Numerical Progress details */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-3">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-navy-800 tracking-tight">
            {formatCurrency(totalRaised)}
          </span>
          <span className="text-sm text-slate-500 font-medium">raised of {formatCurrency(goalAmount)} goal</span>
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-lg border border-amber-100">
            {percentage}% Complete
          </span>
        </div>
      </div>

      {/* The Visual Progress Bar */}
      <div className="relative w-full h-5 bg-navy-100 rounded-full overflow-hidden shadow-inner border border-navy-200/20 mb-6">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 rounded-full transition-all duration-1000 ease-out shadow-lg"
          style={{ width: `${displayPercentage}%` }}
        >
          {/* Subtle animated shimmer inside progress bar */}
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[shimmer_2s_infinite_linear]" />
        </div>
      </div>

      {/* Progress Cards Footer details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-6">
        {/* Remaining amount */}
        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 hover:bg-slate-50 transition-colors">
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Remaining</div>
          <div className="text-base font-bold text-slate-700 mt-1">
            {remainingAmount > 0 ? formatCurrency(remainingAmount) : 'Goal Fully Met! 🎉'}
          </div>
        </div>

        {/* Contribution Count */}
        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 hover:bg-slate-50 transition-colors">
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Total Donors</div>
          <div className="text-base font-bold text-slate-700 mt-1 flex items-center gap-1.5">
            <Award className="w-4.5 h-4.5 text-amber-500" />
            {donationCount} {donationCount === 1 ? 'Contribution' : 'Contributions'}
          </div>
        </div>

        {/* Last updated timestamp */}
        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 hover:bg-slate-50 transition-colors">
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Last Updated</div>
          <div className="text-xs font-medium text-slate-500 mt-2">
            {lastUpdated ? new Date(lastUpdated).toLocaleString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: true,
            }) : 'Just now'}
          </div>
        </div>
      </div>
    </div>
  );
}
