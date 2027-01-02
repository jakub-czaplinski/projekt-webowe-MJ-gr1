import { useMemo, useState } from "react";
import { PIERWSZE_PRODUKTY, type KoszykProdukt, type Produkt } from "./typy";
import { StronaProduktu } from "./pages/StronaProduktu";
import { ListaProduktow } from "./components/ListaProduktow";

export function App() {
  const [wyszukiwane, setWyszukiwane] = useState<string>("");
  const [koszyk, setKoszyk] = useState<KoszykProdukt[]>([]);
  const [wybraneIdProduktu, setWybraneIdProduktu] = useState<number | null>(
    null,
  );

  const filtrowaneProdukty = useMemo(() => {
    const zapytanie = wyszukiwane.trim().toLowerCase();
    if (!zapytanie) return PIERWSZE_PRODUKTY;
    return PIERWSZE_PRODUKTY.filter((p) =>
      p.nazwa.toLowerCase().includes(zapytanie),
    );
  }, [wyszukiwane]);

  const dodawanieProduktu = (produkt: Produkt, ilosc: number) => {
    const bezpiecznaIlosc = Math.max(1, Math.floor(ilosc));

    setKoszyk((prevKoszyk) => {
      const istniejace = prevKoszyk.find(
        (przedmiot) => przedmiot.id === produkt.id,
      );
      if (istniejace) {
        return prevKoszyk.map((przedmiot) =>
          przedmiot.id === produkt.id
            ? { ...przedmiot, ilosc: przedmiot.ilosc + bezpiecznaIlosc }
            : przedmiot,
        );
      }
      return [...prevKoszyk, { ...produkt, ilosc: bezpiecznaIlosc }];
    });
  };

  const calkowitePrzedmioty = koszyk.reduce(
    (suma, przedmiot) => suma + przedmiot.ilosc,
    0,
  );

  if (wybraneIdProduktu !== null) {
    const produkt = PIERWSZE_PRODUKTY.find((p) => p.id === wybraneIdProduktu);
    return (
      <div>
        <p>
          {" "}
          W koszyku: <strong>{calkowitePrzedmioty}</strong>szt.{" "}
        </p>
        <StronaProduktu
          produkt={produkt}
          onDodajDoKoszyka={dodawanieProduktu}
          onPowroc={() => setWybraneIdProduktu(null)}
        />
      </div>
    );
  }

  return (
    <div>
      <h1>Sklep</h1>
      <p>
        W koszyku: <strong>{calkowitePrzedmioty}</strong> szt.{" "}
      </p>
      <div>
        <input
          type="text"
          placeholder="Szukaj produktu..."
          value={wyszukiwane}
          onChange={(e) => setWyszukiwane(e.target.value)}
        />
      </div>

      <h2>Produkty</h2>
      <ListaProduktow
        produkty={filtrowaneProdukty}
        onDodajDoKoszyka={dodawanieProduktu}
        onWybierzProdukt={(id) => setWybraneIdProduktu(id)}
      />
    </div>
  );
}

export default App;
