import { Donation, Stats } from './types';

class Database {
  private state: {
    goalAmount: number;
    donations: Donation[];
  } = {
    goalAmount: 30000,
    donations: [
      {
        id: "uuid-1",
        donorName: "Ahmed",
        amount: 500,
        date: "2026-05-25",
        notes: "For community center",
        createdAt: new Date("2026-05-25T08:00:00Z").toISOString()
      },
      {
        id: "uuid-2",
        donorName: "Fatima",
        amount: 100,
        date: "2026-05-24",
        notes: "May Allah accept this from us.",
        createdAt: new Date("2026-05-24T12:00:00Z").toISOString()
      },
      {
        id: "uuid-3",
        donorName: "Yasin",
        amount: 1500,
        date: "2026-05-23",
        notes: "Sadaqa Jariyah for our grandparents",
        createdAt: new Date("2026-05-23T14:30:00Z").toISOString()
      },
      {
        id: "uuid-4",
        donorName: "Zainab",
        amount: 250,
        date: "2026-05-22",
        createdAt: new Date("2026-05-22T09:15:00Z").toISOString()
      }
    ]
  };

  getAllDonations(limit?: number, offset?: number, query?: string) {
    let list = [...this.state.donations].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    if (query) {
      const q = query.toLowerCase();
      list = list.filter(d => d.donorName.toLowerCase().includes(q));
    }

    const total = list.length;

    if (offset !== undefined || limit !== undefined) {
      const start = offset || 0;
      const end = limit !== undefined ? start + limit : list.length;
      list = list.slice(start, end);
    }

    return { donations: list, total };
  }

  addDonation(donation: Omit<Donation, 'id' | 'createdAt'>) {
    const newDonation: Donation = {
      id: crypto.randomUUID(),
      donorName: donation.donorName,
      donorPhone: donation.donorPhone || '',
      donorEmail: donation.donorEmail || '',
      amount: donation.amount,
      date: donation.date || new Date().toISOString().split('T')[0],
      notes: donation.notes || '',
      createdAt: new Date().toISOString()
    };
    this.state.donations.push(newDonation);
    return newDonation;
  }

  deleteDonation(id: string): boolean {
    const initialLength = this.state.donations.length;
    this.state.donations = this.state.donations.filter(d => d.id !== id);
    return this.state.donations.length < initialLength;
  }

  getStats(): Stats {
    const totalRaised = this.state.donations.reduce((sum, d) => sum + d.amount, 0);
    return {
      goalAmount: this.state.goalAmount,
      totalRaised,
      percentage: this.state.goalAmount > 0 
        ? Math.round((totalRaised / this.state.goalAmount) * 100) 
        : 0,
      donationCount: this.state.donations.length
    };
  }

  updateGoal(amount: number) {
    this.state.goalAmount = amount;
    return this.getStats();
  }
}

// Global caching for Hot Module Replacement in dev mode
const globalForDb = global as unknown as { db: Database };
export const db = globalForDb.db || new Database();
if (process.env.NODE_ENV !== 'production') globalForDb.db = db;
