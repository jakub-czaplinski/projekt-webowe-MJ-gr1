import { useState } from "react";
import type { Produkt } from "../typy";

interface ListaProduktowProps {
  produkty: Produkt[];
  onDodajDoKoszyka: (produkt: Produkt, ilosc: number) => void;
  onWybierzProdukt: (produktId: number) => void;
}

export function ListaProduktow({
  produkty,
  onDodajDoKoszyka,
  onWybierzProdukt,
}: ListaProduktowProps) {
  const [ilosci, setIlosci] = useState<Record<number, number>>({});

  const zmianaIlosci = (produktId: number, rawVal: string) => {
    const parsed = Number(rawVal);
    setIlosci((prev) => ({
      ...prev,
      [produktId]:
        Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1,
    }));
  };

  if (produkty.length === 0) {
    return <p>Brak produktów spełniających kryteria.</p>;
  }

  return (
    <ul>
      {produkty.map((produkt) => {
        const ilosc = ilosci[produkt.id] ?? 1;

        return (
          <li key={produkt.id}>
            <strong>{produkt.nazwa}</strong> - {produkt.cena} zł <br />
            <input
              type="number"
              min={1}
              value={ilosc}
              onChange={(e) => zmianaIlosci(produkt.id, e.target.value)}
            />
            <button
              type="button"
              onClick={() => onDodajDoKoszyka(produkt, ilosc)}
            >
              Dodaj do koszyka
            </button>
            <button type="button" onClick={() => onWybierzProdukt(produkt.id)}>
              Zobacz produkt
            </button>
          </li>
        );
      })}
    </ul>
  );
}
