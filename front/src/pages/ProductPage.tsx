import { useState } from "react";
import { FIRST_PRODUCTS } from "../typy";
import { useBasketContext } from "../basket/Basket";
import { useNavigate, useParams } from "react-router";

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addingProducts, totalItems } = useBasketContext();
  const [quantity, setQuantity] = useState<number>(1);
  const product = FIRST_PRODUCTS.find((p) => String(p.id) === id);

  if (!product) {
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
    setQuantity(
      Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1,
    );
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

      <h1>{product.name}</h1>
      <p>
        Cena: <strong>{product.price} zł</strong>
      </p>
      <p>{product.desc}</p>
      <div>
        <label>
          Ilość:{" "}
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => ZmienIlosc(e.target.value)}
          />
          <label>
            <button
              type="button"
              onClick={() => addingProducts(product, quantity)}
            >
              Dodaj do koszyka
            </button>
          </label>
        </label>
      </div>
    </div>
  );
}
