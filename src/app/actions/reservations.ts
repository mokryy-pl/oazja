'use server';

import { z } from 'zod';

const reservationSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(9),
  date: z.date(),
  time: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
  people: z.coerce.number().min(1),
  message: z.string().optional(),
});

export async function addReservation(data: unknown) {
  const parsed = reservationSchema.safeParse(data);

  if (!parsed.success) {
    return { success: false, error: 'Nieprawidłowe dane formularza.' };
  }

  try {
    const reservationData = {
      ...parsed.data,
      timestamp: new Date(),
    };

    // In a real application, you would save this to Firestore:
    // import { db } from '@/lib/firebase/firestore';
    // await db.collection('reservations').add(reservationData);
    console.log('Reservation would be saved to Firestore:', reservationData);

    // And send an email notification:
    // await sendReservationEmail(reservationData);
    console.log('Email notification would be sent for:', reservationData.email);

    return { success: true };
  } catch (error) {
    console.error('Error adding reservation:', error);
    return { success: false, error: 'Nie udało się przetworzyć rezerwacji. Prosimy spróbować ponownie.' };
  }
}
