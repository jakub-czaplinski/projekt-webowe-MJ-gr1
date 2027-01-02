import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { type Product } from "../types";

// Main store page with product list and search bar
export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="products-loading">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="home-page-container">
      <input
        placeholder="Szukaj produktu po nazwie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      <ul className="products-list">
        {filtered.map((product) => (
          <li key={product.id} className="product-box">
            <img height="200" src={product.image} alt={product.title} />
            <div className="product-info">
              <h5>{product.title}</h5>
              <h6>{product.description.slice(0, 90)}...</h6>
              <h6>{product.price.toFixed(2)} zł</h6>
            </div>
            <div className="product-buttons">
              <button
                onClick={() => {
                  navigate("/product/" + product.id);
                }}
              >
                Szczegóły
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
