import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const stats = db.getStats();
    return NextResponse.json(stats);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

// Optionally support POST/PUT to update the goal amount
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { goalAmount } = body;

    if (goalAmount === undefined || typeof goalAmount !== 'number' || goalAmount <= 0) {
      return NextResponse.json(
        { error: 'Goal Amount must be a positive number.' },
        { status: 400 }
      );
    }

    const newStats = db.updateGoal(goalAmount);
    return NextResponse.json(newStats);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
