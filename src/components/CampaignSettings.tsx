'use client';

import React, { useState } from 'react';
import { Stats } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Settings, Target, CheckCircle2, AlertCircle, Save, Sparkles, RefreshCcw } from 'lucide-react';

interface CampaignSettingsProps {
  stats: Stats;
  onGoalUpdated: () => void;
}

export default function CampaignSettings({ stats, onGoalUpdated }: CampaignSettingsProps) {
  const [newGoal, setNewGoal] = useState<number | ''>(stats.goalAmount);
  
  // UI States
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const goalPresets = [10000, 20000, 30000, 50000, 75000, 100000];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (newGoal === '' || isNaN(Number(newGoal)) || Number(newGoal) <= 0) {
      setError('Please enter a valid positive goal amount.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/stats', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goalAmount: Number(newGoal) }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update campaign settings.');
      }

      setSuccess(true);
      onGoalUpdated(); // Sync state across dashboard

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPreset = (val: number) => {
    setNewGoal(val);
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-fade-in">
      
      {/* Title block */}
      <div>
        <h2 className="text-xl font-bold text-navy-800 tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-navy-800" /> Campaign Configuration Settings
        </h2>
        <p className="text-sm text-slate-500 font-light mt-1">
          Adjust project fundraising targets, monitor active parameters, and configure admin configurations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-start">
        {/* Goal editor card: Left 2/3 columns */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-md p-6 md:p-8">
          <div className="mb-6">
            <h3 className="text-base font-bold text-navy-800 tracking-tight flex items-center gap-1.5">
              <Target className="w-4.5 h-4.5 text-amber-500" /> Set Fundraising Target Goal
            </h3>
            <p className="text-xs text-slate-400 font-light mt-0.5">
              Updating the campaign target immediately adjusts the visual progress bar indicators.
            </p>
          </div>

          {success && (
            <div className="mb-6 flex items-center gap-2.5 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl animate-fade-in shadow-inner">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <div className="text-xs font-bold">Campaign Target Updated Successfully!</div>
            </div>
          )}

          {error && (
            <div className="mb-6 flex items-center gap-2.5 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
              <div className="text-xs font-bold">{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input field */}
            <div>
              <label className="block text-xs font-bold text-navy-800 uppercase tracking-wider mb-2">
                Fundraising Goal Amount ($)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">$</span>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 50000"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 transition-colors text-sm"
                />
              </div>
            </div>

            {/* Presets */}
            <div>
              <span className="block text-xs font-bold text-navy-800 uppercase tracking-wider mb-2">
                Quick Presets
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {goalPresets.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleSelectPreset(val)}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border-2 transition-all duration-200 hover:scale-105 active:scale-95 ${
                      newGoal === val
                        ? 'border-amber-400 bg-amber-50 text-amber-700'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    ${val / 1000}K
                  </button>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              disabled={loading || newGoal === stats.goalAmount}
              className="w-full bg-gradient-to-r from-navy-800 to-navy-900 text-white font-bold py-3.5 px-4 rounded-xl border-t border-navy-700 shadow-md hover:from-navy-900 hover:to-navy-950 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCcw className="w-4 h-4 animate-spin" /> Updating Target...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Campaign Changes
                </>
              )}
            </button>
          </form>
        </div>

        {/* Informative Side card: Right 1/3 columns */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-6 md:p-8 flex flex-col justify-between h-full">
          <div>
            <h3 className="text-sm font-bold text-navy-800 tracking-tight flex items-center gap-1.5 mb-4">
              <Sparkles className="w-4.5 h-4.5 text-amber-500" /> Active Statistics Summary
            </h3>
            
            <div className="space-y-4">
              {/* Current Goal display */}
              <div className="pb-3.5 border-b border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold uppercase tracking-wider">Current Target</span>
                <span className="font-extrabold text-navy-800 text-sm">{formatCurrency(stats.goalAmount)}</span>
              </div>

              {/* Net Raised display */}
              <div className="pb-3.5 border-b border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold uppercase tracking-wider">Net Contributions</span>
                <span className="font-extrabold text-navy-800 text-sm">{formatCurrency(stats.totalRaised)}</span>
              </div>

              {/* Percentage met display */}
              <div className="pb-3.5 border-b border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold uppercase tracking-wider">Goal Accomplishment</span>
                <span className="font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                  {stats.percentage}%
                </span>
              </div>
            </div>
          </div>

          {/* Advice card block */}
          <div className="mt-8 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs leading-relaxed text-slate-500 font-light">
            <span className="font-bold text-navy-800 block mb-1">Administrative Note</span>
            Updating fundraising target numbers only alters local dashboard presentation. To hook up permanent cloud storage engines (like Supabase, MongoDB, or PostgreSQL), please proceed with Phase 2 persistence development.
          </div>
        </div>
      </div>
    </div>
  );
}
