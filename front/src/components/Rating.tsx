interface RatingProps {
  rating: number;
  setRating?: Function;
  maxRating: number;
  size?: string;
}

export default function Rating({
  rating,
  setRating = (_) => {},
  maxRating,
  size = "big",
}: RatingProps) {
  let stars: React.JSX.Element[] = [];
  for (let i = 0; i < maxRating; i++) {
    stars.push(
      <button
        key={i}
        className={
          (i <= rating ? "star" : "star-empty") +
          (size === "big" ? "-big" : "-small")
        }
        onClick={(e) => {
          e.preventDefault();
          setRating(i);
        }}
      />,
    );
  }

  return <>{stars}</>;
}
