'use client';

import { useMemo } from 'react';
import { useCollection, useUser, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, ShieldAlert } from 'lucide-react';
import { Reservation } from '@/lib/types';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function ReservationsList() {
  const firestore = useFirestore();
  const reservationsCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'reservations');
  }, [firestore]);
  
  const { data: reservations, isLoading, error } = useCollection<Reservation>(reservationsCollection);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Wczytywanie rezerwacji...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <ShieldAlert className="h-4 w-4" />
        <AlertTitle>Błąd</AlertTitle>
        <AlertDescription>
          Nie udało się załadować rezerwacji. Sprawdź swoje uprawnienia w regułach Firestore.
          <pre className="mt-2 text-xs bg-gray-800 p-2 rounded-md">{error.message}</pre>
        </AlertDescription>
      </Alert>
    );
  }
  
  if (!reservations || reservations.length === 0) {
    return <TableCaption>Brak rezerwacji do wyświetlenia.</TableCaption>;
  }
  
  // Sortowanie rezerwacji malejąco po dacie (timestamp)
  const sortedReservations = [...reservations].sort((a, b) => {
    const dateA = a.timestamp?.toDate ? a.timestamp.toDate() : new Date(0);
    const dateB = b.timestamp?.toDate ? b.timestamp.toDate() : new Date(0);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Data rezerwacji</TableHead>
          <TableHead>Godzina</TableHead>
          <TableHead>Imię i nazwisko</TableHead>
          <TableHead>Liczba osób</TableHead>
          <TableHead>Kontakt</TableHead>
           <TableHead>Wiadomość</TableHead>
          <TableHead>Złożono</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedReservations.map((reservation) => (
          <TableRow key={reservation.id}>
            <TableCell>{format(reservation.date, 'PPP', { locale: pl })}</TableCell>
            <TableCell>{reservation.time}</TableCell>
            <TableCell className="font-medium">{reservation.name}</TableCell>
            <TableCell>{reservation.people}</TableCell>
            <TableCell>
              <div>{reservation.email}</div>
              <div>{reservation.phone}</div>
            </TableCell>
            <TableCell>{reservation.message || '-'}</TableCell>
            <TableCell>
              {reservation.timestamp?.toDate ? format(reservation.timestamp.toDate(), 'dd.MM.yyyy HH:mm', { locale: pl }) : 'Brak daty'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}


export default function ReservationsPage() {
    const { user, isUserLoading } = useUser();

    if (isUserLoading) {
        return (
          <div className="flex justify-center items-center min-h-screen">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        );
    }

    // TODO: Zabezpieczyć tę stronę!
    // Poniższy kod jest uproszczony. W prawdziwej aplikacji należałoby zaimplementować
    // pełny system logowania (np. przez email/hasło) i sprawdzać, czy użytkownik
    // ma odpowiednie uprawnienia (np. rolę 'admin') przed wyświetleniem danych.
    // Reguły Firestore również powinny zostać odpowiednio zaostrzone.

    // if (!user) {
    //     return (
    //         <div className="container mx-auto py-10 px-4 text-center">
    //             <Card className="max-w-md mx-auto shadow-2xl">
    //                 <CardHeader>
    //                     <CardTitle>Dostęp zastrzeżony</CardTitle>
    //                     <CardDescription>
    //                         Musisz być zalogowany, aby zobaczyć tę stronę.
    //                     </CardDescription>
    //                 </CardHeader>
    //                 <CardContent>
    //                      <Button asChild>
    //                         <Link href="/login">Zaloguj się</Link>
    //                      </Button>
    //                 </CardContent>
    //             </Card>
    //         </div>
    //     );
    // }

    return (
        <div className="container mx-auto py-10 px-4">
            <Card className="shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Panel Rezerwacji</CardTitle>
                    <CardDescription>
                        Przeglądaj wszystkie rezerwacje złożone przez klientów.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ReservationsList />
                </CardContent>
            </Card>
        </div>
    );
}
