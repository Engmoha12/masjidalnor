import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/database';
import { isValidEmail } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('query') || undefined;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;
    const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined;

    const result = db.getAllDonations(limit, offset, query);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { donorName, donorPhone, donorEmail, amount, date, notes } = body;

    // Validation
    if (!donorName || typeof donorName !== 'string' || donorName.trim().length < 2) {
      return NextResponse.json(
        { error: 'Donor Name is required and must be at least 2 characters.' },
        { status: 400 }
      );
    }

    if (amount === undefined || typeof amount !== 'number' || amount < 1) {
      return NextResponse.json(
        { error: 'Donation Amount is required and must be at least $1.00.' },
        { status: 400 }
      );
    }

    if (donorEmail && typeof donorEmail === 'string' && donorEmail.trim() !== '') {
      if (!isValidEmail(donorEmail)) {
        return NextResponse.json(
          { error: 'Provided email format is invalid.' },
          { status: 400 }
        );
      }
    }

    // Add donation
    const newDonation = db.addDonation({
      donorName: donorName.trim(),
      donorPhone: donorPhone ? donorPhone.trim() : '',
      donorEmail: donorEmail ? donorEmail.trim() : '',
      amount,
      date,
      notes: notes ? notes.trim() : ''
    });

    return NextResponse.json(newDonation, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
