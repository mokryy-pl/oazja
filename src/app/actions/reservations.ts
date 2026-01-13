'use server';

import { initializeFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection } from 'firebase/firestore';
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
    const { firestore } = initializeFirebase();
    const reservationsCol = collection(firestore, 'reservations');
    
    const reservationData = {
      ...parsed.data,
      timestamp: new Date(),
    };
    
    addDocumentNonBlocking(reservationsCol, reservationData);

    return { success: true };
  } catch (error) {
    console.error('Error adding reservation:', error);
    return { success: false, error: 'Nie udało się przetworzyć rezerwacji. Prosimy spróbować ponownie.' };
  }
}
