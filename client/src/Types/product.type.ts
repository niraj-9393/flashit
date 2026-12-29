export interface Product {
  _id: string;
  title: string;
  price: number;
  descriptions: string;
  stock: number;
  rating: number;
  isActive: boolean;
  images: string[];
  categories: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}