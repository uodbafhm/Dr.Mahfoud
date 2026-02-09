
export type Language = 'ar' | 'en';

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface WorkingHours {
  day: string;
  morning: string;
  evening: string;
  closed: boolean;
}
