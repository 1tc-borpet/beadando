export interface Review {
  id?: number;
  bookId: number;
  review: string;
  rating: number; // 1..5
}
