export interface Produkt {
  id: number;
  nazwa: string;
  cena: number;
  opis: string;
}

export interface KoszykProdukt extends Produkt {
  quantity: number;
}

export const PIERWSZE_PRODUKTY: Produkt[] = [
  { id: 1, nazwa: "Klwaiatura", cena: 249, opis: "" },
  { id: 2, nazwa: "Myszka", cena: 99, opis: "" },
  { id: 3, nazwa: "Słuchawki", cena: 349, opis: "" },
];
