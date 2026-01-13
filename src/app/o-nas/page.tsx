import RestaurantMap from '@/components/Map';
import { settings, restaurantData } from '@/lib/data';
import { Clock, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
            O nas
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Poznaj historię i pasję, która stoi za smakami Oazji.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg leading-relaxed">
            <p>
              Witaj w <span className="font-bold text-primary">Oazji</span>, Twoim porcie do kulinarnych skarbów Azji w sercu Wrocławia. Nasza restauracja narodziła się z miłości do autentycznych smaków i pragnienia dzielenia się nimi.
            </p>
            <p>
              {restaurantData.description}
            </p>
            <p>
              Stawiamy na przyjazną, otwartą atmosferę, gdzie każdy może poczuć się jak w domu, odkrywając nowe smaki. Zapraszamy do wspólnej podróży po azjatyckich ścieżkach kulinarnych!
            </p>
          </div>
          <div className="aspect-w-4 aspect-h-3">
            <Image
              src="https://picsum.photos/seed/about-us/800/600"
              alt="Wnętrze restauracji Oazja"
              width={800}
              height={600}
              className="rounded-lg shadow-xl object-cover"
              data-ai-hint="restaurant interior people"
            />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <MapPin className="h-6 w-6 text-primary" /> Adres
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>{settings.address}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <Phone className="h-6 w-6 text-primary" /> Telefon & Email
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a href={`tel:${settings.phone}`} className="block hover:text-primary">{settings.phone}</a>
              <a href={`mailto:${settings.email}`} className="block hover:text-primary">{settings.email}</a>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <Clock className="h-6 w-6 text-primary" /> Godziny otwarcia
              </CardTitle>
            </CardHeader>
            <CardContent>
              {Object.entries(settings.openingHours).map(([day, hours]) => (
                <p key={day}>{day}: {hours}</p>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-8 font-headline">Jak do nas trafić?</h2>
          <RestaurantMap />
        </div>
      </div>
    </div>
  );
}
