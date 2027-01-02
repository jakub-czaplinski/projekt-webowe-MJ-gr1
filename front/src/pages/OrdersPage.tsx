import { useStore } from "../context/StoreContext";
import { type Order } from "../types";

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="orders-page-container">
      <h4>Historia zamówień</h4>
      {orders.length === 0 ? (
        <p>Brak złożonych zamówień.</p>
      ) : (
        <ol>
          {orders.map((order: Order) => (
            <li key={order.id}>
              <h6> Zamówienie #{order.id}</h6>
              <p className="order-info">
                Data: {order.date} | Liczba pozycji: {order.items.length}
              </p>
              <p className="order-price">Kwota: {order.total} zł</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
