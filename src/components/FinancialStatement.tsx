'use client';

import React, { useState } from 'react';
import { Donation, Stats } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  FileBarChart,
  Printer,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  Award,
  ArrowUpRight,
  ArrowDownRight,
  Heart,
  CheckCircle,
} from 'lucide-react';

interface FinancialStatementProps {
  stats: Stats;
  donations: Donation[];
}

export default function FinancialStatement({ stats, donations }: FinancialStatementProps) {
  const [exporting, setExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  // Compute detailed financial calculations
  const largestGift = donations.length > 0 ? Math.max(...donations.map((d) => d.amount)) : 0;
  const smallestGift = donations.length > 0 ? Math.min(...donations.map((d) => d.amount)) : 0;
  const averageGift = stats.donationCount > 0 ? stats.totalRaised / stats.donationCount : 0;

  // Find the largest donor details
  const largestDonor = donations.find((d) => d.amount === largestGift);

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    setExporting(true);
    setExportSuccess(false);

    setTimeout(() => {
      // Create CSV content
      const headers = ['Donation ID', 'Donor Name', 'Amount', 'Date', 'Phone', 'Email', 'Notes', 'Registered At'];
      const rows = donations.map((d) => [
        d.id,
        d.donorName,
        d.amount,
        d.date,
        d.donorPhone || '',
        d.donorEmail || '',
        d.notes || '',
        d.createdAt,
      ]);

      const csvContent =
        'data:text/csv;charset=utf-8,' +
        [headers.join(','), ...rows.map((row) => row.map((val) => `"${val}"`).join(','))].join('\n');

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `masjid_alnoor_sadaqa_statement_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setExporting(false);
      setExportSuccess(true);

      setTimeout(() => {
        setExportSuccess(false);
      }, 3000);
    }, 1000);
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-fade-in print:p-0 print:bg-white print:text-black">
      
      {/* Dynamic Style tags for advanced printing styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          aside { display: none !important; }
          .no-print { display: none !important; }
          main { padding: 0 !important; margin: 0 !important; }
          .print-full-width { width: 100% !important; max-width: 100% !important; padding: 0 !important; border: none !important; box-shadow: none !important; }
        }
      `}} />

      {/* Title & Action Buttons Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-navy-800 tracking-tight flex items-center gap-2">
            <FileBarChart className="w-6 h-6 text-navy-800" /> Financial Statement & Ledger
          </h2>
          <p className="text-sm text-slate-500 font-light mt-1">
            Conduct audits, export ledgers, or print campaign accounts.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Export Button */}
          <button
            onClick={handleExportCSV}
            disabled={exporting || donations.length === 0}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl shadow-sm hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50"
          >
            {exporting ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-slate-700" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" /> Export CSV
              </>
            )}
          </button>

          {/* Print Button */}
          <button
            onClick={handlePrint}
            disabled={donations.length === 0}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-navy-800 hover:bg-navy-950 text-white font-bold text-xs rounded-xl shadow-md hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50"
          >
            <Printer className="w-4 h-4" /> Print Audit Statement
          </button>
        </div>
      </div>

      {/* Export notification */}
      {exportSuccess && (
        <div className="flex items-center gap-2.5 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl no-print">
          <CheckCircle className="w-5 h-5 text-emerald-500" />
          <span className="text-xs font-bold">Ledger Exported Successfully! Check your browser downloads.</span>
        </div>
      )}

      {/* Audit Stats Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Average gift size */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between print:border print:shadow-none">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Average Gift Size</span>
            <span className="text-xl font-extrabold text-navy-800">{formatCurrency(averageGift)}</span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl no-print">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        {/* Largest Single gift */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between print:border print:shadow-none">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Largest Contribution</span>
            <span className="text-xl font-extrabold text-navy-800">{formatCurrency(largestGift)}</span>
            {largestDonor && (
              <span className="text-[9px] text-slate-400 font-medium block mt-0.5 truncate max-w-[150px]">
                By {largestDonor.donorName}
              </span>
            )}
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl no-print">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>

        {/* Smallest Single gift */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between print:border print:shadow-none">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Smallest Contribution</span>
            <span className="text-xl font-extrabold text-navy-800">{formatCurrency(smallestGift)}</span>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl no-print">
            <ArrowDownRight className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Ledger Printable Card */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-6 md:p-8 print-full-width">
        
        {/* Printable Header Profile (Hidden on Screen, Visible on Print) */}
        <div className="hidden print:flex items-center justify-between border-b-2 border-slate-200 pb-6 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">MASJID AL-NOOR</h1>
            <p className="text-xs text-slate-500 font-light mt-0.5">Sadaqa Jariyah Fundraising Campaign Audit Ledger</p>
            <p className="text-xs text-slate-400 mt-2">Printed Date: {new Date().toLocaleDateString()}</p>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400">Campaign Target</div>
            <div className="text-xl font-extrabold text-slate-800">{formatCurrency(stats.goalAmount)}</div>
            <div className="text-xs font-bold text-amber-600 mt-1">{stats.percentage}% Target Met</div>
          </div>
        </div>

        {/* Ledger Summary */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-6 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-navy-800 tracking-tight">Audit Statement Ledger</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Reflects all cleared mock contributions in active cache.
            </p>
          </div>

          <div className="text-left sm:text-right text-xs">
            <div className="font-semibold text-slate-500">
              Total Raised: <span className="font-bold text-navy-800">{formatCurrency(stats.totalRaised)}</span>
            </div>
            <div className="font-semibold text-slate-500 mt-1">
              Audit Count: <span className="font-bold text-navy-800">{stats.donationCount} Records</span>
            </div>
          </div>
        </div>

        {/* Ledger Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-2">Donor Details</th>
                <th className="pb-3">Date</th>
                <th className="pb-3">Contact</th>
                <th className="pb-3 max-w-[200px]">Notes</th>
                <th className="pb-3 text-right pr-2">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {donations.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400 italic">
                    No contributions registered in database.
                  </td>
                </tr>
              ) : (
                donations.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Donor Details */}
                    <td className="py-4 pl-2 font-bold text-slate-700">
                      <div>{d.donorName}</div>
                      <span className="inline-block mt-1 px-1.5 py-0.5 bg-slate-100 text-[8px] font-bold text-slate-500 rounded uppercase">
                        {d.amount >= 1000 ? 'Gold' : d.amount >= 250 ? 'Silver' : 'Donor'}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-4 text-slate-500 font-medium">
                      {formatDate(d.date)}
                    </td>

                    {/* Contact */}
                    <td className="py-4 text-slate-500 font-light">
                      {d.donorPhone && <div className="font-mono">{d.donorPhone}</div>}
                      {d.donorEmail && <div className="text-[10px] text-slate-400 font-medium">{d.donorEmail}</div>}
                      {!d.donorPhone && !d.donorEmail && <span className="italic text-slate-300">-</span>}
                    </td>

                    {/* Notes */}
                    <td className="py-4 text-slate-500 italic font-light max-w-[200px] truncate pr-4" title={d.notes}>
                      {d.notes ? `"${d.notes}"` : <span className="text-slate-300 font-normal">-</span>}
                    </td>

                    {/* Amount */}
                    <td className="py-4 text-right pr-2 font-extrabold text-navy-800 text-sm">
                      {formatCurrency(d.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Audit Verification Footer */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" /> Authorized under Al-Noor Islamic Board
          </div>
          <div className="italic">
            Verification Hash ID: {crypto.randomUUID().slice(0, 18).toUpperCase()}...
          </div>
        </div>
      </div>
    </div>
  );
}
