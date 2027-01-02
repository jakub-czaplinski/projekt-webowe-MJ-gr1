export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  username: string;
  role: "user" | "admin";
}

export interface Order {
  id: number;
  date: string;
  items: CartItem[];
  total: string;
}

export interface Review {
  id: number;
  productId: number;
  author: string;
  email: string;
  message: string;
  rating: number;
  date: string;
}
