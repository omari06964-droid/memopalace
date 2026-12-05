import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { usePalaces } from "../PalaceContext.jsx";

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const normalize = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");

function QuizRunner({ palace }) {
  const { saveResult } = usePalaces();
  const [order, setOrder] = useState(() => shuffle(palace.stations));
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(null);
  const [score, setScore] = useState(0);
  const [hint, setHint] = useState(false);
  const [done, setDone] = useState(false);

  const current = order[index];
  const total = order.length;

  const check = (e) => {
    e.preventDefault();
    if (checked) return;
    const ok = normalize(answer) === normalize(current.item);
    setChecked(ok ? "right" : "wrong");
    if (ok) setScore((s) => s + 1);
  };

  const giveUp = () => {
    if (!checked) setChecked("wrong");
  };

  const next = () => {
    if (index + 1 >= total) {
      saveResult(palace.id, Math.round((score / total) * 100));
      setDone(true);
    } else {
      setIndex(index + 1);
      setAnswer("");
      setChecked(null);
      setHint(false);
    }
  };

  const restart = () => {
    setOrder(shuffle(palace.stations));
    setIndex(0);
    setAnswer("");
    setChecked(null);
    setScore(0);
    setHint(false);
    setDone(false);
  };

  if (done) {
    const percent = Math.round((score / total) * 100);
    return (
      <div className="quiz result">
        <h1>
          {percent >= 80 ? "🎉 Excellent!" : percent >= 50 ? "👍 Good job" : "💪 Keep practicing"}
        </h1>
        <p className="result__score">{percent}%</p>
        <p>
          You answered {score} out of {total} correctly
        </p>
        <div className="page-head__actions">
          <button className="btn btn--primary" onClick={restart}>
            Try again
          </button>
        <Link className="btn btn--ghost" to={`/palace/$DIL0`}>
            Back to palace
          </Link>
        </div>
      </div>
    );
  }

  const progress = ((index + (checked ? 1 : 0)) / total) * 100;

  return (
    <div className="quiz">
    <Link to={`/palace/${palace.id}`} className="back">
        ← Back to palace
      </Link>

      <div className="progress">
        <div className="progress__bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="quiz__count">
        Question {index + 1} of {total} · Score: {score}
      </p>

      <p className="quiz__label">📍 You are now at</p>
      <h2 className="quiz__place">{current.place}</h2>
      <p className="quiz__label">What did you place here?</p>

      <form onSubmit={check}>
        <input
          className="input"
          autoFocus
          value={answer}
          disabled={!!checked}
          placeholder="Type your answer..."
          onChange={(e) => setAnswer(e.target.value)}
        />

        {!checked && (
          <div className="page-head__actions">
            <button className="btn btn--primary" type="submit">
              Check
            </button>
            <button
              className="btn btn--ghost"
              type="button"
              onClick={() => setHint(true)}
              disabled={hint || !current.image}
            >
              💡 Hint
            </button>
            <button className="btn btn--ghost" type="button" onClick={giveUp}>
              I don't remember
            </button>
          </div>
        )}
      </form>

      {hint && !checked && current.image && <p className="quiz__hint">🎬 {current.image}</p>}

      {checked && (
        <div className={`feedback feedback--${checked}`}>
          {checked === "right" ? (
            <p>✅ Correct!</p>
          ) : (
            <p>
              ❌ The correct answer: <strong>{current.item}</strong>
            </p>
          )}
          <button className="btn btn--primary" onClick={next}>
            {index + 1 >= total ? "See results" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

function Quiz() {
  const { id } = useParams();
  const { getPalace } = usePalaces();
  const palace = getPalace(id);

  if (!palace) {
    return (
      <div className="empty">
        <p>This palace does not exist.</p>
        <Link className="btn btn--primary" to="/">
          Back to my palaces
        </Link>
      </div>
    );
  }

  if (palace.stations.length === 0) {
    return (
      <div className="empty">
        <p>This palace is empty. Add some stations first so you can quiz yourself.</p>
        <Link className="btn btn--primary" to={`/palace/${id}`}>
          Add stations
        </Link>
      </div>
    );
  }

  return <QuizRunner key={palace.id} palace={palace} />;
}

export default Quiz;