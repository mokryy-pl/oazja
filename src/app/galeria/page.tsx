import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function GalleryPage() {
  const galleryImages = PlaceHolderImages.filter(p => p.imageHint.includes('gallery') || p.imageHint.includes('food'));

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
          Galeria
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Zobacz naszą restaurację i dania, które serwujemy.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryImages.map((image) => (
          <div key={image.id} className="group aspect-w-1 aspect-h-1 block w-full overflow-hidden rounded-lg bg-gray-100 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-gray-100">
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
    </div>
  );
}
