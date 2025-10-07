export interface Ebook {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  price: {
    ariary: number;
    usd: number;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  avatarUrl: string;
  quote: string;
}
