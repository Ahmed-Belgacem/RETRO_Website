export default function Stars({ rating = 5 }) {
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div className="stars" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((index) => {
        if (index + 1 <= rounded) {
          return <i key={index} className="fa-solid fa-star fstar" />;
        }
        if (index + 0.5 <= rounded) {
          return (
            <i key={index} className="fa-solid fa-star-half-stroke fstar" />
          );
        }
        return <i key={index} className="fa-regular fa-star fstar-empty" />;
      })}
    </div>
  );
}
