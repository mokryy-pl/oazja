export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
}

export interface RestaurantSettings {
  phone: string;
  email: string;
  address: string;
  openingHours: Record<string, string>;
}

export interface Reservation {
    id?: string;
    name: string;
    email: string;
    phone: string;
    date: Date;
    time: string;
    people: number;
    message?: string;
    timestamp?: any;
}
