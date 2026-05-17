export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Créer une réservation
export async function POST(req: Request) {
  const { name, phone, date, slot } = await req.json();

  if (!name || !phone || !date || !slot) {
    return NextResponse.json({ error: 'Champs manquants' }, { status: 400 });
  }

  // Vérifier si le créneau est déjà pris
  const existing = await prisma.reservation.findFirst({
    where: { date, slot },
  });

  if (existing) {
    return NextResponse.json({ error: 'Créneau déjà réservé' }, { status: 409 });
  }

  const reservation = await prisma.reservation.create({
    data: { name, phone, date, slot },
  });

  return NextResponse.json(reservation, { status: 201 });
}

// Récupérer les créneaux déjà pris pour une date
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get('date');

  if (!date) {
    return NextResponse.json({ error: 'Date requise' }, { status: 400 });
  }

  const reservations = await prisma.reservation.findMany({
    where: { date },
    select: { slot: true },
  });

  const bookedSlots = reservations.map(r => r.slot);
  return NextResponse.json({ bookedSlots });
}