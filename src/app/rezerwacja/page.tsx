import ReservationForm from '@/components/ReservationForm';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ReservationPage() {
  return (
    <div className="container mx-auto max-w-4xl py-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
          Rezerwacja stolika
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Zaplanuj swoją wizytę w Oazji. Wypełnij formularz, a my skontaktujemy się z Tobą w celu potwierdzenia rezerwacji.
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Formularz rezerwacji</CardTitle>
          <CardDescription>
            Rezerwacje online przyjmowane są z co najmniej 24-godzinnym wyprzedzeniem. W przypadku rezerwacji na ten sam dzień prosimy o kontakt telefoniczny.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ReservationForm />
        </CardContent>
      </Card>
    </div>
  );
}
