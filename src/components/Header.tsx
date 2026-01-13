'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, Utensils, X, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/#glowna', label: 'Główna' },
  { href: '/#menu', label: 'Menu' },
  { href: '/#o-nas', label: 'O Nas' },
  { href: '/#galeria', label: 'Galeria' },
  { href: '/#rezerwacja', label: 'Rezerwacja' },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      const sections = navLinks.map(link => document.getElementById(link.href.substring(2)));
      let currentSection = '';

      sections.forEach(section => {
        if (section && window.scrollY >= section.offsetTop - 100) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
      href={href}
      className={cn(
        'transition-colors hover:text-primary',
        activeSection === href.substring(2) ? 'text-primary font-semibold' : 'text-foreground'
      )}
    >
      {children}
    </Link>
  );
  
  const MobileNavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <SheetClose asChild>
      <Link
        href={href}
        className={cn(
          'block p-4 text-lg font-medium transition-colors hover:bg-secondary',
          activeSection === href.substring(2) ? 'text-primary' : 'text-foreground'
        )}
      >
        {children}
      </Link>
    </SheetClose>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'bg-background/95 shadow-md backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/#glowna" className="flex items-center gap-2 text-2xl font-bold font-headline text-primary">
            <Leaf size={28} />
            <span>Oazja</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
             <Button asChild className="hidden md:flex bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/#dostawa">
                <Utensils className="mr-2 h-4 w-4" /> Zamów online
              </Link>
            </Button>

            {/* Mobile Navigation Trigger */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Otwórz menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:w-[320px] p-0">
                  <div className="flex flex-col h-full">
                    <div className="p-4 border-b flex justify-between items-center">
                       <Link href="/#glowna" className="flex items-center gap-2 text-2xl font-bold font-headline text-primary">
                        <Leaf size={28} />
                        <span>Oazja</span>
                      </Link>
                      <SheetClose asChild>
                         <Button variant="ghost" size="icon">
                            <X className="h-6 w-6" />
                         </Button>
                      </SheetClose>
                    </div>
                    <nav className="flex-grow mt-6">
                      {navLinks.map((link) => (
                        <MobileNavLink key={link.href} href={link.href}>{link.label}</MobileNavLink>
                      ))}
                    </nav>
                    <div className="p-4 border-t">
                      <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Link href="/#dostawa">
                          <Utensils className="mr-2 h-4 w-4" /> Zamów online
                        </Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
