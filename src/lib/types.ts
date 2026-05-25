export interface Donation {
  id: string; // UUID
  donorName: string;
  donorPhone?: string;
  donorEmail?: string;
  amount: number;
  date: string; // ISO string format for JSON serialization
  notes?: string;
  createdAt: string; // ISO string format
}

export interface Stats {
  goalAmount: number;
  totalRaised: number;
  percentage: number;
  donationCount: number;
}
