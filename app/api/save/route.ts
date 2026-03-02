import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ ok: true, message: 'Simulation save endpoint stubbed for MVP.' });
}
