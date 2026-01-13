import Image from 'next/image';
import type { MenuItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from './ui/badge';

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === item.imageUrl);

  return (
    <Card className="flex flex-col md:flex-row overflow-hidden hover:shadow-2xl transition-shadow duration-300 h-full shadow-xl border-none">
      {placeholder && (
        <div className="md:w-1/3 w-full h-48 md:h-auto relative">
          <Image
            src={placeholder.imageUrl}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            data-ai-hint={placeholder.imageHint}
          />
        </div>
      )}
      <div className={`flex flex-col ${placeholder ? 'md:w-2/3' : 'w-full'}`}>
        <CardHeader>
          <div className="flex justify-between items-start gap-4">
            <CardTitle className="font-headline text-lg">{item.name}</CardTitle>
            <Badge variant="secondary" className="text-base font-semibold text-primary whitespace-nowrap shadow-sm">
              {item.price.toFixed(2)} zł
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>{item.description}</CardDescription>
        </CardContent>
      </div>
    </Card>
  );
}
