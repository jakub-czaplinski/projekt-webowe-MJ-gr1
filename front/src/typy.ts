export interface Product {
  id: number;
  name: string;
  price: number;
  desc: string;
}

export interface BasketItems extends Product {
  quantity: number;
}

export const FIRST_PRODUCTS: Product[] = [
  { id: 1, name: "Klwaiatura", price: 249, desc: "" },
  { id: 2, name: "Myszka", price: 99, desc: "" },
  { id: 3, name: "Słuchawki", price: 349, desc: "" },
];
