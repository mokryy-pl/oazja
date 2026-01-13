import type { MenuItem, RestaurantSettings } from './types';

export const restaurantData = {
  name: "Oazja",
  description: "Oazja to restauracja we Wrocławiu serwująca autentyczną kuchnię azjatycką. Specjalizujemy się w daniach takich jak ramen, bao, i pad thai. Nasza misja to dostarczanie niezapomnianych smaków Azji w przyjaznej atmosferze. Używamy tylko świeżych składników, aby każde danie było wyjątkowe."
};

export const settings: RestaurantSettings = {
  phone: '+48 123 456 789',
  email: 'kontakt@oazja.wroclaw.pl',
  address: 'ul. Jurija Gagarina 5, Wrocław',
  openingHours: {
    'Poniedziałek - Czwartek': '12:00 - 22:00',
    'Piątek - Sobota': '12:00 - 23:00',
    'Niedziela': '12:00 - 21:00',
  },
};

export const menu: MenuItem[] = [
  // Przystawki
  {
    id: '1',
    name: 'Spring Rolls',
    description: 'Chrupiące sajgonki z warzywami i sosem słodko-kwaśnym.',
    price: 18.00,
    category: 'Przystawki',
    imageUrl: 'menu-spring-rolls',
  },
  {
    id: '2',
    name: 'Gyoza z kurczakiem',
    description: 'Smażone japońskie pierożki z nadzieniem z kurczaka i warzyw.',
    price: 22.00,
    category: 'Przystawki',
    imageUrl: 'menu-gyoza',
  },
  {
    id: '3',
    name: 'Edamame',
    description: 'Gotowane strączki soi z solą morską.',
    price: 15.00,
    category: 'Przystawki',
    imageUrl: 'menu-edamame',
  },

  // Bao
  {
    id: '4',
    name: 'Bao z boczkiem',
    description: 'Puszysta bułeczka na parze z długo pieczonym boczkiem, orzeszkami i kolendrą.',
    price: 25.00,
    category: 'Bao',
    imageUrl: 'menu-bao-pork',
  },
  {
    id: '5',
    name: 'Bao z krewetkami w tempurze',
    description: 'Bułeczka bao z krewetkami w chrupiącej tempurze i sosem majonezowym.',
    price: 28.00,
    category: 'Bao',
    imageUrl: 'menu-bao-shrimp',
  },

  // Dania główne
  {
    id: '6',
    name: 'Pad Thai z kurczakiem',
    description: 'Smażony makaron ryżowy z kurczakiem, tofu, jajkiem, orzeszkami i kiełkami fasoli.',
    price: 38.00,
    category: 'Dania główne',
    imageUrl: 'menu-pad-thai',
  },
  {
    id: '7',
    name: 'Kurczak Teriyaki',
    description: 'Kawałki kurczaka w słodkim sosie teriyaki, podawane z ryżem i sezamem.',
    price: 36.00,
    category: 'Dania główne',
    imageUrl: 'menu-teriyaki',
  },
  {
    id: '8',
    name: 'Wołowina po tajsku',
    description: 'Soczysta wołowina smażona z warzywami w ostrym sosie bazyliowym.',
    price: 45.00,
    category: 'Dania główne',
    imageUrl: 'menu-beef-thai',
  },

  // Zupy
  {
    id: '9',
    name: 'Shoyu Ramen',
    description: 'Bulion na bazie sosu sojowego z makaronem ramen, boczkiem chashu, jajkiem i warzywami.',
    price: 39.00,
    category: 'Zupy',
    imageUrl: 'menu-ramen-shoyu',
  },
  {
    id: '10',
    name: 'Miso Ramen',
    description: 'Intensywny bulion na bazie pasty miso z makaronem, tofu, kukurydzą i szczypiorkiem.',
    price: 37.00,
    category: 'Zupy',
    imageUrl: 'menu-ramen-miso',
  },
  {
    id: '11',
    name: 'Tom Yum z krewetkami',
    description: 'Ostro-kwaśna tajska zupa z krewetkami, grzybami, trawą cytrynową i galangalem.',
    price: 28.00,
    category: 'Zupy',
    imageUrl: 'menu-tom-yum',
  },

  // Sides
  {
    id: '12',
    name: 'Kimchi',
    description: 'Tradycyjna koreańska kiszona kapusta pekińska.',
    price: 12.00,
    category: 'Sides',
    imageUrl: 'menu-kimchi',
  },
  {
    id: '13',
    name: 'Ryż jaśminowy',
    description: 'Gotowany na parze ryż jaśminowy.',
    price: 8.00,
    category: 'Sides',
    imageUrl: 'menu-rice',
  },

  // Napoje
  {
    id: '14',
    name: 'Herbata jaśminowa',
    description: 'Aromatyczna herbata jaśminowa.',
    price: 10.00,
    category: 'Napoje',
    imageUrl: 'menu-tea',
  },
  {
    id: '15',
    name: 'Matcha Latte',
    description: 'Japońska zielona herbata matcha z mlekiem.',
    price: 15.00,
    category: 'Napoje',
    imageUrl: 'menu-matcha',
  },
];
