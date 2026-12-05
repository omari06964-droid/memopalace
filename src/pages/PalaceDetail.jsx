import { Link } from "react-router-dom";

function PalaceCard({ palace, onDelete }) {
  const count = palace.stations.length;

  return (
    <article className="palace-card">
      <div className="palace-card__top">
        <span className="palace-card__emoji">{palace.emoji}</span>

        <button
          className="icon-btn"
          onClick={() => onDelete(palace.id)}
          aria-label="Delete palace"
        >
          🗑️
        </button>
      </div>

      <h3>{palace.name}</h3>

      <p className="palace-card__count">
        {count} {count === 1 ? "station" : "stations"}
      </p>

      <div className="palace-card__actions">
        <Link
          className="btn btn--primary"
          to={`/palace/${palace.id}`}
        >
          Open palace
        </Link>

        <Link
          className={`btn btn--ghost ${
            count < 1 ? "btn--disabled" : ""
          }`}
          to={`/quiz/${palace.id}`}
          onClick={(e) => {
            if (count < 1) {
              e.preventDefault();
            }
          }}
        >
          Quiz
        </Link>
      </div>
    </article>
  );
}

export default PalaceCard;