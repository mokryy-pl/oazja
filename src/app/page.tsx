import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Utensils, MenuSquare, BookMarked } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const galleryImages = PlaceHolderImages.filter(p => p.imageHint.includes('gallery'));

  return (
    <div className="flex flex-col items-center">
      <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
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
          <h1 className="text-5xl md:text-7xl font-bold font-headline drop-shadow-lg">Oazja</h1>
          <p className="mt-4 text-lg md:text-2xl max-w-2xl drop-shadow-md">
            Autentyczna kuchnia azjatycka we Wrocławiu
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/dostawa">
                <Utensils className="mr-2 h-5 w-5" /> Zamów online
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/menu">
                <MenuSquare className="mr-2 h-5 w-5" /> Zobacz menu
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/rezerwacja">
                <BookMarked className="mr-2 h-5 w-5" /> Rezerwuj stolik
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full max-w-6xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Poczuj smak Azji</h2>
          <p className="mt-2 text-lg text-muted-foreground">Nasze wnętrza i dania, które Cię zachwycą.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.slice(0, 4).map((img, index) => (
            <div key={img.id} className={`aspect-w-1 aspect-h-1 ${index > 1 ? 'hidden md:block' : ''}`}>
              <Image
                src={img.imageUrl}
                alt={img.description}
                fill
                className="object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, 25vw"
                data-ai-hint={img.imageHint}
              />
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Button asChild variant="outline">
            <Link href="/galeria">Zobacz więcej zdjęć</Link>
          </Button>
        </div>
      </section>
      
      <section className="w-full bg-secondary py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Dostawa do Twojego domu</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Masz ochotę na nasze pyszności, ale nie chcesz wychodzić z domu? Zamów jedzenie z dostawą przez naszych partnerów.
            </p>
            <div className="mt-6 flex gap-4">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="#" target="_blank" rel="noopener noreferrer">Pyszne.pl</a>
              </Button>
              <Button asChild size="lg" className="bg-primary text-primary-foreground">
                <a href="#" target="_blank" rel="noopener noreferrer">Wolt</a>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <Card className="w-full max-w-sm shadow-xl">
              <CardContent className="p-0">
                <Image 
                  src="https://picsum.photos/seed/delivery/600/400"
                  width={600}
                  height={400}
                  alt="Delivery person with food"
                  className="rounded-lg object-cover"
                  data-ai-hint="food delivery"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
