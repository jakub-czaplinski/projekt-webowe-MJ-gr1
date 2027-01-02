import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { useStore } from "../context/StoreContext";

export default function LoginPage() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const { login } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate("/");
    } else {
      setError("Nieprawidłowa nazwa użytkownika lub hasło.");
    }
  };

  return (
    <div className="login-page-container">
      <h5>Logowanie</h5>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit} className="login-form">
        <p>Nazwa użytkownika</p>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <p>Hasło</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="submit" type="submit">
          Zaloguj się
        </button>
      </form>
      <p className="info">
        Konta testowe: <br /> student1 / 123 <br /> student2 / alamakota <br />{" "}
        admin / admin123
      </p>
    </div>
  );
}
