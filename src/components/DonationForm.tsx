'use client';

import React, { useState } from 'react';
import { DollarSign, Phone, Mail, User, FileText, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { isValidEmail } from '@/lib/utils';

interface DonationFormProps {
  onSuccess: () => void;
}

export default function DonationForm({ onSuccess }: DonationFormProps) {
  // Form State
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [amount, setAmount] = useState<number | ''>('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  // UI State
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});

  const amountPresets = [25, 50, 100, 250, 500, 1000];

  const validate = () => {
    const errors: { [key: string]: string } = {};

    if (!donorName.trim()) {
      errors.donorName = 'Donor name is required.';
    } else if (donorName.trim().length < 2) {
      errors.donorName = 'Donor name must be at least 2 characters.';
    }

    if (amount === '' || isNaN(Number(amount))) {
      errors.amount = 'Amount is required.';
    } else if (Number(amount) < 1) {
      errors.amount = 'Amount must be at least $1.00.';
    }

    if (donorEmail.trim()) {
      if (!isValidEmail(donorEmail.trim())) {
        errors.donorEmail = 'Please enter a valid email address.';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validate()) return;

    setLoading(true);

    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName,
          donorPhone: donorPhone.trim() || undefined,
          donorEmail: donorEmail.trim() || undefined,
          amount: Number(amount),
          date,
          notes: notes.trim() || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      // Success sequence
      setSuccess(true);
      setDonorName('');
      setDonorPhone('');
      setDonorEmail('');
      setAmount('');
      setDate(new Date().toISOString().split('T')[0]);
      setNotes('');
      setValidationErrors({});

      // Callback to refresh dashboard data
      onSuccess();

      // Clear success notification after 3 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 3000);

    } catch (err: any) {
      setError(err.message || 'Failed to submit donation.');
    } finally {
      setLoading(false);
    }
  };

  const selectPreset = (val: number) => {
    setAmount(val);
    if (validationErrors.amount) {
      const updated = { ...validationErrors };
      delete updated.amount;
      setValidationErrors(updated);
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-md p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-navy-800 tracking-tight flex items-center gap-2">
          Register New Sadaqa
        </h2>
        <p className="text-sm text-slate-500 font-light mt-1">
          Complete the form below to register a donor's contribution in real-time.
        </p>
      </div>

      {success && (
        <div className="mb-6 flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl animate-fade-in shadow-inner">
          <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
          <div>
            <div className="font-bold text-sm">Donation Registered Successfully!</div>
            <div className="text-xs text-emerald-700 font-medium">Progress and recent donation list updated instantly.</div>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 flex items-center gap-3 p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl">
          <AlertCircle className="w-6 h-6 text-rose-500 shrink-0" />
          <div className="text-sm font-bold">{error}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Donor Name field */}
        <div>
          <label className="block text-xs font-bold text-navy-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-slate-400" /> Donor Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Ahmed Ali"
            value={donorName}
            onChange={(e) => {
              setDonorName(e.target.value);
              if (validationErrors.donorName) {
                const updated = { ...validationErrors };
                delete updated.donorName;
                setValidationErrors(updated);
              }
            }}
            className={`w-full px-4 py-3 rounded-xl border-2 transition-colors duration-200 text-sm focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 ${
              validationErrors.donorName ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200'
            }`}
          />
          {validationErrors.donorName && (
            <p className="text-xs text-rose-500 font-medium mt-1.5 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {validationErrors.donorName}
            </p>
          )}
        </div>

        {/* Amount & Presets */}
        <div>
          <label className="block text-xs font-bold text-navy-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-slate-400" /> Donation Amount ($) <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">$</span>
            <input
              type="number"
              min="1"
              step="any"
              placeholder="0.00"
              value={amount}
              onChange={(e) => {
                const val = e.target.value === '' ? '' : Number(e.target.value);
                setAmount(val);
                if (validationErrors.amount) {
                  const updated = { ...validationErrors };
                  delete updated.amount;
                  setValidationErrors(updated);
                }
              }}
              className={`w-full pl-8 pr-4 py-3 rounded-xl border-2 transition-colors duration-200 text-sm focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 ${
                validationErrors.amount ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200'
              }`}
            />
          </div>
          {validationErrors.amount && (
            <p className="text-xs text-rose-500 font-medium mt-1.5 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {validationErrors.amount}
            </p>
          )}

          {/* Amount Presets */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
            {amountPresets.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => selectPreset(val)}
                className={`py-2 px-1 text-xs font-bold rounded-xl border-2 transition-all duration-200 hover:scale-105 active:scale-95 ${
                  amount === val
                    ? 'border-amber-400 bg-amber-50 text-amber-700 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                }`}
              >
                ${val}
              </button>
            ))}
          </div>
        </div>

        {/* Date Field */}
        <div>
          <label className="block text-xs font-bold text-navy-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" /> Donation Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 transition-colors duration-200 text-sm focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800"
          />
        </div>

        {/* Optional contact details (phone & email) in half-width */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-navy-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone <span className="text-slate-400 font-normal text-[10px]">(Optional)</span>
            </label>
            <input
              type="tel"
              placeholder="e.g. 555-0199"
              value={donorPhone}
              onChange={(e) => setDonorPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 transition-colors duration-200 text-sm focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-navy-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-slate-400" /> Email <span className="text-slate-400 font-normal text-[10px]">(Optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. ahmed@gmail.com"
              value={donorEmail}
              onChange={(e) => {
                setDonorEmail(e.target.value);
                if (validationErrors.donorEmail) {
                  const updated = { ...validationErrors };
                  delete updated.donorEmail;
                  setValidationErrors(updated);
                }
              }}
              className={`w-full px-4 py-3 rounded-xl border-2 transition-colors duration-200 text-sm focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 ${
                validationErrors.donorEmail ? 'border-rose-300 bg-rose-50/10' : 'border-slate-200'
              }`}
            />
            {validationErrors.donorEmail && (
              <p className="text-xs text-rose-500 font-medium mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {validationErrors.donorEmail}
              </p>
            )}
          </div>
        </div>

        {/* Notes textarea */}
        <div>
          <label className="block text-xs font-bold text-navy-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-slate-400" /> Message / Notes <span className="text-slate-400 font-normal text-[10px]">(Optional)</span>
          </label>
          <textarea
            rows={3}
            placeholder="e.g. In memory of..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 transition-colors duration-200 text-sm focus:outline-none focus:border-navy-800 focus:ring-1 focus:ring-navy-800 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-navy-800 to-navy-900 text-white font-bold py-3.5 px-4 rounded-xl border-t border-navy-700 shadow-md hover:from-navy-900 hover:to-navy-950 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processing Donation...
            </>
          ) : (
            'Donate Now / Register'
          )}
        </button>
      </form>
    </div>
  );
}
