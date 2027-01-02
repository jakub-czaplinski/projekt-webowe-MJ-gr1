import { useState, type FormEvent } from "react";
import { useStore } from "../context/StoreContext";
import Rating from "./Rating";
import { type Review } from "../types";

interface ProductReviewsProps {
  productId: number;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const { user, reviews, addReview, updateReview, deleteReview } = useStore();

  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [rating, setRating] = useState<number | null>(5);
  const [error, setError] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const productReviews = reviews.filter((r) => r.productId === productId);
  const userHasReviewed = user
    ? productReviews.some((r) => r.author === user.username)
    : false;

  const validate = (): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Podaj poprawny adres e-mail.");
      return false;
    }
    if (message.trim().length < 5) {
      setError("Treść opinii musi mieć co najmniej 5 znaków.");
      return false;
    }
    if (!rating || rating < 1) {
      setError("Wybierz ocenę w gwiazdkach.");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate() || !rating) return;

    if (editingId !== null) {
      updateReview(editingId, email.trim(), message.trim(), rating);
      setEditingId(null);
    } else {
      addReview(productId, email.trim(), message.trim(), rating);
    }

    setEmail("");
    setMessage("");
    setRating(5);
  };

  const startEdit = (review: Review) => {
    setEditingId(review.id);
    setEmail(review.email);
    setMessage(review.message);
    setRating(review.rating);
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEmail("");
    setMessage("");
    setRating(5);
    setError("");
  };

  return (
    <>
      <h2>Opinie o produkcie ({productReviews.length})</h2>

      {!user ? (
        <h3 className="info">Zaloguj się, aby dodać opinię o tym produkcie.</h3>
      ) : userHasReviewed && editingId === null ? (
        <h3 className="success">
          Dodałeś już opinię do tego produktu. Możesz ją edytować lub usunąć
          poniżej.
        </h3>
      ) : (
        <div className="your-review">
          <h6>{editingId !== null ? "Edytuj swoją opinię" : "Dodaj opinię"}</h6>

          {error && <h3 className="error">{error}</h3>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="rating">
              <strong> Ocena </strong>
              <Rating rating={rating} maxRating={5} setRating={setRating} />
            </div>

            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Twoja opinia
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </label>

            <div>
              <button className="submit" type="submit">
                {editingId !== null ? "Zapisz zmiany" : "Wyślij opinię"}
              </button>
              {editingId !== null && (
                <button onClick={cancelEdit}>Anuluj</button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Lista opinii */}
      {productReviews.length === 0 ? (
        <p color="text.secondary">
          Brak opinii dla tego produktu. Bądź pierwszą osobą, która go oceni!
        </p>
      ) : (
        <ul className="reviews-box">
          {productReviews.map((review) => {
            const isAuthor = user?.username === review.author;
            const isAdmin = user?.role === "admin";

            return (
              <li key={review.id}>
                <div className="review-header">
                  <p className="review-author">{review.author} </p>
                  <p className="review-email"> ({review.email})</p>
                  <div>
                    <Rating
                      rating={Math.round(review.rating)}
                      maxRating={5}
                      size={"small"}
                    />
                  </div>

                  {(isAuthor || isAdmin) && (
                    <div className="review-options">
                      {isAuthor && (
                        <button
                          onClick={() => startEdit(review)}
                          aria-label="Edytuj opinię"
                        >
                          Edytuj opinię
                        </button>
                      )}
                      {(isAuthor || isAdmin) && (
                        <button
                          onClick={() => deleteReview(review.id)}
                          aria-label="Usuń opinię"
                        >
                          Usuń opinię
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="divider"></div>
                <h4 className="review-body">{review.message}</h4>
                <p className="review-date">{review.date}</p>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
