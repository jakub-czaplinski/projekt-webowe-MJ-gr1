// src/context/StoreContext.tsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  type Product,
  type CartItem,
  type User,
  type Order,
  type Review,
} from "../types";

interface MockUser extends User {
  password: string;
}

interface StoreContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (id: number) => void;
  orders: Order[];
  checkout: () => void;
  reviews: Review[];
  addReview: (
    productId: number,
    email: string,
    message: string,
    rating: number,
  ) => void;
  updateReview: (
    reviewId: number,
    email: string,
    message: string,
    rating: number,
  ) => void;
  deleteReview: (reviewId: number) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const MOCK_USERS: MockUser[] = [
  { username: "student1", password: "123", role: "user" },
  { username: "student2", password: "alamakota", role: "user" },
  { username: "admin", password: "admin123", role: "admin" },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("shop_user");
    return saved ? (JSON.parse(saved) as User) : null;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("shop_cart");
    return saved ? (JSON.parse(saved) as CartItem[]) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("shop_orders");
    return saved ? (JSON.parse(saved) as Order[]) : [];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem("shop_reviews");
    return saved ? (JSON.parse(saved) as Review[]) : [];
  });

  useEffect(() => {
    localStorage.setItem("shop_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("shop_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("shop_reviews", JSON.stringify(reviews));
  }, [reviews]);

  const login = (username: string, password: string): boolean => {
    const found = MOCK_USERS.find(
      (u) => u.username === username && u.password === password,
    );
    if (found) {
      const userData: User = { username: found.username, role: found.role };
      setUser(userData);
      localStorage.setItem("shop_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("shop_user");
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const checkout = () => {
    if (cart.length === 0) return;
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const newOrder: Order = {
      id: Date.now(),
      date: new Date().toLocaleString("pl-PL"),
      items: cart,
      total: total.toFixed(2),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  const addReview = (
    productId: number,
    email: string,
    message: string,
    rating: number,
  ) => {
    if (!user) return;
    const newReview: Review = {
      id: Date.now(),
      productId,
      author: user.username,
      email,
      message,
      rating,
      date: new Date().toLocaleString("pl-PL"),
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const updateReview = (
    reviewId: number,
    email: string,
    message: string,
    rating: number,
  ) => {
    setReviews((prev) =>
      prev.map((rev) =>
        rev.id === reviewId
          ? {
              ...rev,
              email,
              message,
              rating,
              date: `${new Date().toLocaleString("pl-PL")} (edytowano)`,
            }
          : rev,
      ),
    );
  };

  const deleteReview = (reviewId: number) => {
    setReviews((prev) => prev.filter((rev) => rev.id !== reviewId));
  };

  return (
    <StoreContext.Provider
      value={{
        user,
        login,
        logout,
        cart,
        addToCart,
        removeFromCart,
        orders,
        checkout,
        reviews,
        addReview,
        updateReview,
        deleteReview,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = (): StoreContextType => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore musi być użyte wewnątrz StoreProvider");
  }
  return context;
};
