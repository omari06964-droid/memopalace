import { useState } from "react";

function Walkthrough({ stations, onClose }) {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);

  const safeIndex = Math.min(i, stations.length - 1);
  const station = stations[safeIndex];

  const go = (step) => {
    setI(safeIndex + step);
    setShow(false);
  };

  return (
    <div className="walk">
      <div className="walk__top">
        <span>
          Station {safeIndex + 1} of {stations.length}
        </span>
        <button className="icon-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      <p className="walk__label">📍 You are now at</p>
      <h2 className="walk__place">{station.place}</h2>

      {station.image && <p className="walk__image">🎬 Imagine: {station.image}</p>}

      {show ? (
        <p className="walk__item">💡 {station.item}</p>
      ) : (
        <button className="btn btn--ghost" onClick={() => setShow(true)}>
          Reveal the answer
        </button>
      )}

      <div className="walk__nav">
        <button className="btn btn--ghost" disabled={safeIndex === 0} onClick={() => go(-1)}>
          Previous
        </button>
        {safeIndex < stations.length - 1 ? (
          <button className="btn btn--primary" onClick={() => go(1)}>
            Next
          </button>
        ) : (
          <button className="btn btn--primary" onClick={onClose}>
            Finish tour
          </button>
        )}
      </div>
    </div>
  );
}

export default Walkthrough;