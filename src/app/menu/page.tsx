import MenuItemCard from '@/components/MenuItemCard';
import { menu } from '@/lib/data';
import { MenuItem } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categories = ['Przystawki', 'Bao', 'Dania główne', 'Zupy', 'Sides', 'Napoje'];

export default function MenuPage() {
  const menuByCategory: Record<string, MenuItem[]> = categories.reduce((acc, category) => {
    acc[category] = menu.filter(item => item.category === category);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-6xl">
          Nasze Menu
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Odkryj bogactwo smaków autentycznej kuchni azjatyckiej.
        </p>
      </div>

      <Tabs defaultValue={categories[0]} className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-3xl grid-cols-2 sm:grid-cols-3 md:grid-cols-6 h-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
          </TabsList>
        </div>

        {categories.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
  );
}
