import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useStore } from "../context/StoreContext";
import { type Product } from "../types";
import ProductReviews from "../components/ProductReviews";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!id) return;
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data: Product) => setProduct(data));
  }, [id]);

  if (!product) {
    return (
      <div className="products-loading">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="product-details-page-container">
      <div className="product-details-header">
        <div>
          <img
            src={product.image}
            alt={product.title}
            style={{ maxHeight: 350, maxWidth: "100%", objectFit: "contain" }}
          />
        </div>
        <div className="product-details-info">
          <h6>{product.category}</h6>
          <h4>{product.title}</h4>
          <h5>{product.description}</h5>
          <h5>{product.price.toFixed(2)} zł</h5>

          <div className="product-details-buttons">
            <label>
              {" "}
              Ilość
              <input
                type="number"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value)))
                }
              />
            </label>
            <button onClick={() => addToCart(product, quantity)}>
              Dodaj do koszyka
            </button>
          </div>
        </div>
      </div>
      <ProductReviews productId={product.id} />
    </div>
  );
}
