import { useState } from "react";
import { PIERWSZE_PRODUKTY } from "../typy";
import { useBasketContext } from "../basket/basket";
import { useNavigate, useParams } from "react-router";

export function StronaProduktu() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addingProducts, totalItems } = useBasketContext();
  const [ilosc, setIlosc] = useState<number>(1);
  const produkt = PIERWSZE_PRODUKTY.find((p) => String(p.id) === id);

  if (!produkt) {
    return (
      <div>
        <p>Nie znaleziono produktu.</p>
        <button type="button" onClick={() => navigate("/")}>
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
      <p>
        {" "}
        W koszyku: <strong>{totalItems}</strong>szt.{" "}
      </p>
      <button type="button" onClick={() => navigate("/")}>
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
              onClick={() => addingProducts(produkt, ilosc)}
            >
              Dodaj do koszyka
            </button>
          </label>
        </label>
      </div>
    </div>
  );
}
