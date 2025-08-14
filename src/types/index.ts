export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  location: string;
  category: 'cultural' | 'natural' | 'historical' | 'religious';
  rating: number;
  comments: Comment[];
}

export interface Comment {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  country: string;
}