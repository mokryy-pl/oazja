import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Utensils, MenuSquare, BookMarked, Clock, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import MenuItemCard from '@/components/MenuItemCard';
import { menu, settings, restaurantData } from '@/lib/data';
import { MenuItem } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReservationForm from '@/components/ReservationForm';
import RestaurantMap from '@/components/Map';

const categories = ['Przystawki', 'Bao', 'Dania główne', 'Zupy', 'Sides', 'Napoje'];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const galleryImages = PlaceHolderImages.filter(p => p.imageHint.includes('gallery') || p.imageHint.includes('food'));
  
  const menuByCategory: Record<string, MenuItem[]> = categories.reduce((acc, category) => {
    acc[category] = menu.filter(item => item.category === category);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <div className="flex flex-col items-center">
      <section id="glowna" className="relative w-full h-[80vh] md:h-screen flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4 flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-headline drop-shadow-lg">Oazja</h1>
          <p className="mt-4 text-lg md:text-2xl max-w-2xl drop-shadow-md">
            Autentyczna kuchnia azjatycka we Wrocławiu
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
              <Link href="/#dostawa">
                <Utensils className="mr-2 h-5 w-5" /> Zamów online
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="shadow-lg">
              <Link href="/#menu">
                <MenuSquare className="mr-2 h-5 w-5" /> Zobacz menu
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="shadow-lg">
              <Link href="/#rezerwacja">
                <BookMarked className="mr-2 h-5 w-5" /> Rezerwuj stolik
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="menu" className="w-full py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
              Nasze Menu
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
              Odkryj bogactwo smaków autentycznej kuchni azjatyckiej, od klasycznych przystawek, przez aromatyczne dania główne, po rozgrzewające zupy.
            </p>
          </div>

          <Tabs defaultValue={categories[0]} className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="grid w-full max-w-3xl grid-cols-2 sm:grid-cols-3 md:grid-cols-6 h-auto shadow-md">
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                ))}
              </TabsList>
            </div>

            {categories.map((category) => (
              <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {menuByCategory[category].length > 0 ? (
                    menuByCategory[category].map((item) => (
                      <MenuItemCard key={item.id} item={item} />
                    ))
                  ) : (
                    <p className="text-muted-foreground col-span-full text-center">Brak dań w tej kategorii.</p>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section id="o-nas" className="w-full py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
              O nas
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
              Poznaj historię i pasję, która stoi za smakami Oazji.
            </p>
          </div>

          <Card className="shadow-2xl overflow-hidden border-none">
            <div className="grid md:grid-cols-2 items-center">
              <div className="p-8 md:p-12 space-y-6 text-lg leading-relaxed">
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
              <div className="aspect-w-4 aspect-h-3 h-full w-full">
                <Image
                  src="https://picsum.photos/seed/about-us/800/600"
                  alt="Wnętrze restauracji Oazja"
                  width={800}
                  height={600}
                  className="object-cover h-full w-full"
                  data-ai-hint="restaurant interior people"
                />
              </div>
            </div>
          </Card>
          
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card className="shadow-xl border-none">
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" /> Adres
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>{settings.address}</p>
              </CardContent>
            </Card>
            <Card className="shadow-xl border-none">
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                  <Phone className="h-6 w-6 text-primary" /> Kontakt
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a href={`tel:${settings.phone}`} className="block hover:text-primary">{settings.phone}</a>
                <a href={`mailto:${settings.email}`} className="block hover:text-primary">{settings.email}</a>
              </CardContent>
            </Card>
            <Card className="shadow-xl border-none">
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                  <Clock className="h-6 w-6 text-primary" /> Godziny otwarcia
                </CardTitle>
              </CardHeader>
              <CardContent>
                {Object.entries(settings.openingHours).map(([day, hours]) => (
                  <p key={day} className="text-sm">{day}: <strong>{hours}</strong></p>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="mt-20">
            <h3 className="text-3xl font-bold text-center mb-8 font-headline">Jak do nas trafić?</h3>
            <div className="shadow-2xl rounded-lg overflow-hidden border-none">
              <RestaurantMap />
            </div>
          </div>
        </div>
      </section>

      <section id="galeria" className="w-full max-w-7xl mx-auto py-20 px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">Galeria</h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">Nasze wnętrza i dania, które Cię zachwycą.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image) => (
            <div key={image.id} className="group aspect-w-1 aspect-h-1 block w-full overflow-hidden rounded-lg bg-gray-100 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-gray-100 shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="pointer-events-none object-cover group-hover:opacity-75 transition-opacity"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                data-ai-hint={image.imageHint}
              />
              <button type="button" className="absolute inset-0 focus:outline-none">
                <span className="sr-only">View details for {image.description}</span>
              </button>
            </div>
          ))}
        </div>
      </section>
      
      <section id="dostawa" className="w-full py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
              Zamów online
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
              Ciesz się smakami Oazji w zaciszu własnego domu. Zamów z dostawą przez naszych partnerów.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-2xl transition-shadow duration-300 shadow-xl border-none">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Pyszne.pl</CardTitle>
                <CardDescription>Szybka i wygodna dostawa</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center text-center">
                <div className="w-48 h-24 relative mb-4">
                  <Image 
                      src="https://picsum.photos/seed/pyszne/200/100" 
                      alt="Pyszne.pl logo"
                      fill
                      className="object-contain"
                      data-ai-hint="logo food"
                      />
                </div>
                <p className="mb-6 text-muted-foreground">
                  Znajdź nas na Pyszne.pl i zamów swoje ulubione dania kilkoma kliknięciami.
                </p>
                <Button asChild size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Zamów na Pyszne.pl
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-shadow duration-300 shadow-xl border-none">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Wolt</CardTitle>
                <CardDescription>Błyskawicznie pod Twoje drzwi</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center text-center">
                <div className="w-48 h-24 relative mb-4">
                  <Image 
                      src="https://picsum.photos/seed/wolt/200/100" 
                      alt="Wolt logo" 
                      fill
                      className="object-contain"
                      data-ai-hint="logo delivery"
                      />
                </div>
                <p className="mb-6 text-muted-foreground">
                  Skorzystaj z aplikacji Wolt, aby otrzymać zamówienie ekspresowo.
                </p>
                <Button asChild size="lg" className="w-full shadow-lg">
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Zamów na Wolt
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="rezerwacja" className="w-full py-20 px-4">
         <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
                Rezerwacja stolika
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Zaplanuj swoją wizytę w Oazji. Wypełnij formularz, a my skontaktujemy się z Tobą w celu potwierdzenia rezerwacji.
              </p>
            </div>

            <Card className="shadow-2xl border-none">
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
      </section>
    </div>
  );
}
