import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Lock } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', 'aria-label': 'Facebook' },
    { icon: Instagram, href: '#', 'aria-label': 'Instagram' },
    { icon: Twitter, href: '#', 'aria-label': 'Twitter' },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold font-headline text-primary">Oazja</h3>
            <p className="mt-2 text-muted-foreground">Autentyczna kuchnia azjatycka.</p>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-semibold tracking-wider uppercase">Nawigacja</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/#glowna" className="hover:text-primary transition-colors">Strona Główna</Link></li>
              <li><Link href="/#menu" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/#o-nas" className="hover:text-primary transition-colors">O Nas</Link></li>
              <li><Link href="/#galeria" className="hover:text-primary transition-colors">Galeria</Link></li>
              <li><Link href="/#rezerwacja" className="hover:text-primary transition-colors">Rezerwacja</Link></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-semibold tracking-wider uppercase">Kontakt</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 shrink-0" />
                <span>ul. Jurija Gagarina 5, Wrocław</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 shrink-0" />
                <a href="tel:+48123456789" className="hover:text-primary transition-colors">+48 123 456 789</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 shrink-0" />
                <a href="mailto:kontakt@oazja.wroclaw.pl" className="hover:text-primary transition-colors">kontakt@oazja.wroclaw.pl</a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-semibold tracking-wider uppercase">Social Media</h4>
            <div className="flex space-x-4 mt-4">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} aria-label={social['aria-label']} className="text-muted-foreground hover:text-primary transition-colors">
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Oazja Wrocław. Wszelkie prawa zastrzeżone.</p>
           <div className="mt-4">
            <Link href="/admin/reservations" className="inline-flex items-center gap-1 text-xs hover:text-primary transition-colors">
              <Lock className="h-3 w-3" />
              Panel Administratora
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
