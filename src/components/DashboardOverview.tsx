'use client';

import React from 'react';
import ProgressBar from './ProgressBar';
import { Donation, Stats } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp, Users, DollarSign, Target, Gift, Calendar, ArrowRight, User } from 'lucide-react';

interface DashboardOverviewProps {
  stats: Stats;
  donations: Donation[];
  lastUpdated: string;
  onNavigateToView: (view: 'register' | 'list') => void;
}

export default function DashboardOverview({
  stats,
  donations,
  lastUpdated,
  onNavigateToView,
}: DashboardOverviewProps) {
  const averageDonation = stats.donationCount > 0 ? stats.totalRaised / stats.donationCount : 0;
  const remainingTarget = Math.max(stats.goalAmount - stats.totalRaised, 0);

  // Take the 3 most recent donations for the Quick Activity feed
  const recentDonations = donations.slice(0, 3);

  // Generate data points for the SVG chart (last 5 donation dates)
  const chartWidth = 500;
  const chartHeight = 150;
  const padding = 25;

  const getChartData = () => {
    // Collect last 5 unique dates or pad with dummy points
    const dateMap: { [key: string]: number } = {};
    
    // Sort donations oldest to newest to plot left-to-right
    const sortedList = [...donations].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    sortedList.forEach((d) => {
      const dateStr = new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dateMap[dateStr] = (dateMap[dateStr] || 0) + d.amount;
    });

    const dates = Object.keys(dateMap).slice(-5);
    const values = dates.map((d) => dateMap[d]);

    if (dates.length < 2) {
      // Pad with dummy points for visual placeholder when list is empty/small
      return [
        { label: 'Day 1', value: 0 },
        { label: 'Day 2', value: 100 },
        { label: 'Day 3', value: 500 },
        { label: 'Day 4', value: 1200 },
        { label: 'Day 5', value: stats.totalRaised || 2000 },
      ];
    }

    return dates.map((label, idx) => ({
      label,
      value: values[idx],
    }));
  };

  const chartPoints = getChartData();
  const maxVal = Math.max(...chartPoints.map((p) => p.value), 500);

  // Compute SVG Polyline points
  const pointsString = chartPoints
    .map((point, index) => {
      const x = padding + (index * (chartWidth - padding * 2)) / (chartPoints.length - 1);
      const y = chartHeight - padding - (point.value * (chartHeight - padding * 2)) / maxVal;
      return `${x},${y}`;
    })
    .join(' ');

  // Compute Closed Polygon points for gradient fill
  const firstX = padding;
  const lastX = chartWidth - padding;
  const bottomY = chartHeight - padding;
  const fillPointsString = `${firstX},${bottomY} ${pointsString} ${lastX},${bottomY}`;

  return (
    <div className="space-y-6 md:space-y-8 animate-fade-in">
      
      {/* Visual Campaign Progress Bar Card */}
      <ProgressBar
        goalAmount={stats.goalAmount}
        totalRaised={stats.totalRaised}
        percentage={stats.percentage}
        donationCount={stats.donationCount}
        lastUpdated={lastUpdated}
      />

      {/* Campaign KPI Statistics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Raised */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Net Contributions</span>
            <span className="text-2xl font-extrabold text-navy-800">{formatCurrency(stats.totalRaised)}</span>
          </div>
          <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:scale-105 transition-transform duration-300">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Total Donors */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Donor Count</span>
            <span className="text-2xl font-extrabold text-navy-800">{stats.donationCount}</span>
          </div>
          <div className="p-3.5 bg-navy-50 text-navy-600 rounded-2xl group-hover:scale-105 transition-transform duration-300">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Average Contribution */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Avg Contribution</span>
            <span className="text-2xl font-extrabold text-navy-800">{formatCurrency(averageDonation)}</span>
          </div>
          <div className="p-3.5 bg-amber-50 text-amber-600 rounded-2xl group-hover:scale-105 transition-transform duration-300">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Target Remaining */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Target Remaining</span>
            <span className="text-2xl font-extrabold text-navy-800">
              {remainingTarget > 0 ? formatCurrency(remainingTarget) : '$0.00'}
            </span>
          </div>
          <div className="p-3.5 bg-amber-500/10 text-amber-700 rounded-2xl group-hover:scale-105 transition-transform duration-300">
            <Target className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Chart & Quick Highlight Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 items-start">
        {/* SVG Donation Velocity Chart: Left 3/5 Columns */}
        <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="mb-4">
            <h3 className="text-base font-bold text-navy-800 tracking-tight flex items-center gap-1.5">
              <TrendingUp className="w-4.5 h-4.5 text-amber-500" /> Donation Velocity Trend
            </h3>
            <p className="text-xs text-slate-400 font-light mt-0.5">
              Visualizes contribution amounts over time.
            </p>
          </div>

          {/* SVG Canvas */}
          <div className="w-full h-auto">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-auto overflow-visible select-none"
            >
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffc107" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ffc107" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="#f1f5f9" strokeWidth="1" />
              <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="#f8fafc" strokeWidth="1" />
              <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="#f8fafc" strokeWidth="1" />

              {/* Gradient Area Fill */}
              <polygon points={fillPointsString} fill="url(#chartGradient)" />

              {/* Plot line */}
              <polyline
                fill="none"
                stroke="#ffc107"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pointsString}
              />

              {/* Active Nodes/Circles */}
              {chartPoints.map((point, index) => {
                const x = padding + (index * (chartWidth - padding * 2)) / (chartPoints.length - 1);
                const y = chartHeight - padding - (point.value * (chartHeight - padding * 2)) / maxVal;
                return (
                  <g key={index} className="group/node cursor-pointer">
                    <circle
                      cx={x}
                      cy={y}
                      r="4.5"
                      fill="#ffffff"
                      stroke="#ffc107"
                      strokeWidth="2.5"
                      className="hover:r-6 hover:fill-navy-800 hover:stroke-amber-400 transition-all duration-150"
                    />
                    {/* Tooltip on Node Hover */}
                    <rect
                      x={x - 30}
                      y={y - 28}
                      width="60"
                      height="18"
                      rx="4"
                      fill="#001f3f"
                      className="opacity-0 group-hover/node:opacity-100 transition-opacity pointer-events-none"
                    />
                    <text
                      x={x}
                      y={y - 16}
                      fill="#ffffff"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="opacity-0 group-hover/node:opacity-100 transition-opacity pointer-events-none font-mono"
                    >
                      ${Math.round(point.value)}
                    </text>
                  </g>
                );
              })}

              {/* X Axis Labels */}
              {chartPoints.map((point, index) => {
                const x = padding + (index * (chartWidth - padding * 2)) / (chartPoints.length - 1);
                return (
                  <text
                    key={index}
                    x={x}
                    y={chartHeight - 8}
                    fill="#94a3b8"
                    fontSize="8.5"
                    fontWeight="semibold"
                    textAnchor="middle"
                    className="font-sans"
                  >
                    {point.label}
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Quick Activity Highlights: Right 2/5 Columns */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-navy-800 tracking-tight flex items-center gap-1.5">
                <Gift className="w-4.5 h-4.5 text-amber-500" /> Recent Highlights
              </h3>
              <button
                onClick={() => onNavigateToView('list')}
                className="text-[10px] font-bold text-amber-600 hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* List entries */}
            <div className="space-y-3.5">
              {recentDonations.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-400 italic">
                  No contributions registered yet.
                </div>
              ) : (
                recentDonations.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 bg-white text-navy-800 rounded-xl border border-slate-100 shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-navy-800 truncate">{d.donorName}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-300" />
                          {new Date(d.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="text-right font-extrabold text-navy-800 text-sm shrink-0">
                      {formatCurrency(d.amount)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Prompt banner */}
          <div className="mt-5 p-4 rounded-2xl bg-navy-950 text-white flex items-center justify-between gap-4">
            <div>
              <div className="text-[10px] text-amber-400 uppercase tracking-widest font-extrabold">New Sadaqa?</div>
              <div className="text-xs font-light text-navy-200 mt-0.5">Add details in seconds.</div>
            </div>
            <button
              onClick={() => onNavigateToView('register')}
              className="px-3 py-1.5 bg-gradient-to-r from-amber-400 to-amber-500 text-navy-950 font-bold text-xs rounded-xl shadow-md hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer"
            >
              Add Donation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
