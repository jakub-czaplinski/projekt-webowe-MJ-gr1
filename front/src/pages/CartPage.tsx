import { useNavigate } from "react-router";
import { useStore } from "../context/StoreContext";
import { type CartItem } from "../types";

export default function CartPage() {
  const { cart, removeFromCart, checkout } = useStore();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum: number, item: CartItem) => sum + item.price * item.quantity,
    0,
  );

  const handleCheckout = () => {
    checkout();
    navigate("/orders");
  };

  return (
    <div className="cart-page-container">
      <h4>Koszyk</h4>
      {cart.length === 0 ? (
        <p>Twój koszyk jest pusty.</p>
      ) : (
        <>
          <ol>
            {cart.map((item: CartItem) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    removeFromCart(item.id);
                  }}
                >
                  Usuń
                </button>
                <strong className="item-title">{item.title}</strong>
                <p>
                  {item.quantity} × {item.price.toFixed(2)} zł`
                </p>
              </li>
            ))}
          </ol>
          <div className="divider"></div>
          <div className="cart-buy">
            <h5> Suma: {total.toFixed(2)} zł</h5>
            <button className="success" onClick={handleCheckout}>
              Złóż zamówienie
            </button>
          </div>
        </>
      )}
    </div>
  );
}
