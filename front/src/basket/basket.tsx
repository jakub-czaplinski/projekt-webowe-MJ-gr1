import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { KoszykProdukt, Produkt } from "../typy";

interface BasketContextValue {
  basket: KoszykProdukt[];
  addingProducts: (product: Produkt, quantity: number) => void;
  totalItems: number;
}

const BasketContext = createContext<BasketContextValue | null>(null);

export function Basket({ children }: { children: ReactNode }) {
  const [basket, setBsaket] = useState<KoszykProdukt[]>([]);

  const addingProducts = (product: Produkt, quantity: number) => {
    const safeQuantity = Math.max(1, Math.floor(quantity));

    setBsaket((prevBasket) => {
      const istniejace = prevBasket.find((p) => p.id === product.id);
      if (istniejace) {
        return prevBasket.map((p) =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + safeQuantity }
            : p,
        );
      }
      return [...prevBasket, { ...product, quantity: safeQuantity }];
    });
  };

  const totalItems = useMemo(
    () => basket.reduce((suma, p) => suma + p.quantity, 0),
    [basket],
  );

  return (
    <BasketContext.Provider value={{ basket, addingProducts, totalItems }}>
      {children}
    </BasketContext.Provider>
  );
}

export function useBasketContext() {
  const ctx = useContext(BasketContext);
  if (!ctx) {
    throw new Error("useBasketContext musi być użyte wewnątrz Basket");
  }
  return ctx;
}
