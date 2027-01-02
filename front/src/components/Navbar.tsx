import { Link, useNavigate } from "react-router";
import { useStore } from "../context/StoreContext";

// Simple navigation bar displayed at the top of the screen. Includes Logo (currently string 'Sklep') and 4 buttons
export default function Navbar() {
  const { user, logout, cart } = useStore();
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="navbar">
      <Link className="navbar-logo" to="/">
        Sklep
      </Link>

      <button
        color="inherit"
        className="navbar-button"
        onClick={() => navigate("/")}
      >
        Produkty
      </button>
      <button
        color="inherit"
        className="navbar-button"
        onClick={() => navigate("/orders")}
      >
        Zamówienia
      </button>
      <button
        color="inherit"
        className="navbar-button"
        onClick={() => navigate("/cart")}
      >
        Koszyk ({totalItems})
      </button>

      {user ? (
        <button
          color="inherit"
          className="navbar-button"
          onClick={handleLogout}
        >
          Wyloguj ({user.username})
        </button>
      ) : (
        <button
          color="inherit"
          className="navbar-button"
          onClick={() => navigate("/login")}
        >
          Zaloguj
        </button>
      )}
    </div>
  );
}
