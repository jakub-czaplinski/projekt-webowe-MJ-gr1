import { useState } from "react";
import type { Produkt } from "../typy";

interface StronaProduktuProps {
  produkt: Produkt | undefined;
  onDodajDoKoszyka: (produkt: Produkt, ilosc: number) => void;
  onPowroc: () => void;
}

export function StronaProduktu({
  produkt,
  onDodajDoKoszyka,
  onPowroc,
}: StronaProduktuProps) {
  const [ilosc, setIlosc] = useState<number>(1);

  if (!produkt) {
    return (
      <div>
        <p>Nie znaleziono produktu.</p>
        <button type="button" onClick={onPowroc}>
          Wróć do strony głównej
        </button>
      </div>
    );
  }

  const ZmienIlosc = (rawVal: string) => {
    const parsed = Number(rawVal);
    setIlosc(Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1);
  };

  return (
    <div>
      <button type="button" onClick={onPowroc}>
        Wróć do produktów
      </button>

      <h1>{produkt.nazwa}</h1>
      <p>
        Cena: <strong>{produkt.cena} zł</strong>
      </p>
      <p>{produkt.opis}</p>
      <div>
        <label>
          Ilość:{" "}
          <input
            type="number"
            min={1}
            value={ilosc}
            onChange={(e) => ZmienIlosc(e.target.value)}
          />
          <label>
            <button
              type="button"
              onClick={() => onDodajDoKoszyka(produkt, ilosc)}
            >
              Dodaj do koszyka
            </button>
          </label>
        </label>
      </div>
    </div>
  );
}
