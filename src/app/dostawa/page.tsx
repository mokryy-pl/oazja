import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';

export default function DeliveryPage() {
  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
            Zamów online
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Ciesz się smakami Oazji w zaciszu własnego domu. Zamów z dostawą przez naszych partnerów.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="hover:shadow-xl transition-shadow duration-300">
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
              <Button asChild size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Zamów na Pyszne.pl
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-shadow duration-300">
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
              <Button asChild size="lg" className="w-full">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Zamów na Wolt
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
