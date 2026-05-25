'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar, { ViewType } from './Sidebar';
import DashboardOverview from './DashboardOverview';
import DonationForm from './DonationForm';
import DonationsList from './DonationsList';
import FinancialStatement from './FinancialStatement';
import CampaignSettings from './CampaignSettings';
import { Donation, Stats } from '@/lib/types';

export default function Dashboard() {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  
  const [stats, setStats] = useState<Stats>({
    goalAmount: 30000,
    totalRaised: 0,
    percentage: 0,
    donationCount: 0,
  });

  const [donations, setDonations] = useState<Donation[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingDonations, setLoadingDonations] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  // Fetch campaign statistics
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch('/api/stats');
      if (response.ok) {
        const data = await response.json();
        setStats(data);
        setLastUpdated(new Date().toISOString());
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoadingStats(false);
    }
  }, []);

  // Fetch recent donations list
  const fetchDonations = useCallback(async () => {
    try {
      const response = await fetch('/api/donations');
      if (response.ok) {
        const data = await response.json();
        setDonations(data.donations);
      }
    } catch (error) {
      console.error('Error fetching donations:', error);
    } finally {
      setLoadingDonations(false);
    }
  }, []);

  // Refresh all dashboard data
  const handleRefreshData = useCallback(() => {
    fetchStats();
    fetchDonations();
  }, [fetchStats, fetchDonations]);

  // Initial fetch on mount
  useEffect(() => {
    handleRefreshData();
  }, [handleRefreshData]);

  // Handle client-side donation filter
  const filteredDonations = donations.filter((donation) =>
    donation.donorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Render active view component
  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <DashboardOverview
            stats={stats}
            donations={donations}
            lastUpdated={lastUpdated}
            onNavigateToView={(view) => setActiveView(view)}
          />
        );
      case 'register':
        return (
          <div className="max-w-2xl mx-auto">
            <DonationForm onSuccess={handleRefreshData} />
          </div>
        );
      case 'list':
        return (
          <DonationsList
            donations={filteredDonations}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            loading={loadingDonations}
          />
        );
      case 'statement':
        return <FinancialStatement stats={stats} donations={donations} />;
      case 'settings':
        return <CampaignSettings stats={stats} onGoalUpdated={handleRefreshData} />;
      default:
        return <DashboardOverview stats={stats} donations={donations} lastUpdated={lastUpdated} onNavigateToView={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50/50">
      
      {/* Sidebar Component */}
      <Sidebar
        activeView={activeView}
        onViewChange={setActiveView}
        donationCount={stats.donationCount}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Content Body */}
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8 max-w-6xl w-full mx-auto print:p-0">
          <div className="py-2 print:py-0">
            {renderActiveView()}
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="py-6 bg-white border-t border-slate-100 text-center text-[10px] sm:text-xs text-slate-400 font-light no-print">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
            <div>© {new Date().getFullYear()} Masjid Al-Noor. All rights reserved.</div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-navy-800 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-navy-800 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-navy-800 transition-colors">Contact Support</a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
