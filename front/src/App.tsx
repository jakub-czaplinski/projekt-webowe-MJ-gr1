
import { StronaProduktu } from "./pages/StronaProduktu";
import { ListaProduktow } from "./components/ListaProduktow";
import { Basket } from "./basket/basket";
import { BrowserRouter, Route, Routes } from "react-router";

export function App() {

  return(
    <Basket>
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<ListaProduktow />} />
      <Route path="/produkt/:id" element={<StronaProduktu />} />
    </Routes>
  </BrowserRouter>
</Basket>
  );
}

export default App;
