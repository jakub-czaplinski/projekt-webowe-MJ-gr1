import { ProductPage } from "./pages/ProductPage";
import { ListOfProducts } from "./components/ProductsList";
import { Basket } from "./basket/basket";
import { BrowserRouter, Route, Routes } from "react-router";

export function App() {
  return (
    <Basket>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ListOfProducts />} />
          <Route path="/produkt/:id" element={<ProductPage />} />
        </Routes>
      </BrowserRouter>
    </Basket>
  );
}

export default App;
