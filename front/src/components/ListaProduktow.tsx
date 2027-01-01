import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useBasketContext } from "../basket/basket";
import { PIERWSZE_PRODUKTY } from "../typy";

export function ListaProduktow() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const { addingProducts, totalItems } = useBasketContext();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return PIERWSZE_PRODUKTY;
    return PIERWSZE_PRODUKTY.filter((p) =>
      p.nazwa.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const changingQuantity = (produktId: number, rawVal: string) => {
    const parsed = Number(rawVal);
    setQuantities((prev) => ({
      ...prev,
      [produktId]:
        Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1,
    }));
  };

  return (
    <div>
      <h1>Sklep</h1>
      <p>
        {" "}
        W koszyku: <strong>{totalItems}</strong>szt.{" "}
      </p>

      <div>
        <input
          type="text"
          placeholder="Szukaj produktu..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {filteredProducts.length === 0 ? (
        <p>Brak produktów spełniających kryteria.</p>
      ) : (
        <ul>
          {filteredProducts.map((produkt) => {
            const quantity = quantities[produkt.id] ?? 1;

            return (
              <li key={produkt.id}>
                <strong>{produkt.nazwa}</strong> - {produkt.cena} zł <br />
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => changingQuantity(produkt.id, e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => addingProducts(produkt, quantity)}
                >
                  Dodaj do koszyka
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/produkt/${produkt.id}`)}
                >
                  Zobacz produkt
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
