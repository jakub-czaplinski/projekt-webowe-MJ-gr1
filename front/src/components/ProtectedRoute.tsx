import { type ReactNode } from "react";
import { Navigate } from "react-router";
import { useStore } from "../context/StoreContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user } = useStore();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}
