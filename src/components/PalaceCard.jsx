import { Link } from "react-router-dom";

function PalaceCard({ palace, onDelete }) {
  const count = palace.stations.length;

  return (
    <div className="card">
      <div className="card__top">
        <span className="card__emoji">{palace.emoji}</span>
        <button
          className="icon-btn"
          onClick={() => onDelete(palace)}
          aria-label="Delete palace"
        >
          🗑️
        </button>
      </div>

      <h3 className="card__name">{palace.name}</h3>
      <p className="card__meta">
        {count} {count === 1 ? "station" : "stations"} · Best score: {palace.stats.best}%
      </p>

      <div className="card__actions">
       <Link className="btn btn--primary" to={`/palace/${palace.id}`}>
          Open
        </Link>
        <Link
         className={`btn btn--ghost ${count < 1 ? "btn--disabled" : ""}`}
          to={`/quiz/${palace.id}`}
        >
          Quiz
        </Link>
      </div>
    </div>
  );
}

export default PalaceCard;