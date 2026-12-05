import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePalaces } from "../PalaceContext.jsx";
import PalaceCard from "../components/PalaceCard.jsx";

const EMOJIS = ["🏠", "🏫", "🏰", "🛣️", "🏖️", "🏢", "🌳", "🚗"];

function Home() {
  const { palaces, addPalace, deletePalace } = usePalaces();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [q, setQ] = useState("");

  const create = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const id = addPalace(name.trim(), emoji);
    setName("");
    navigate(`/palace/${id}`);
  };

  const remove = (palace) => {
    if (window.confirm(`Delete the palace "${palace.name}"?`)) {
  deletePalace(palace.id);
}
  };

  const query = q.trim().toLowerCase();
  const visible = palaces.filter((p) => {
    const text = `${p.name} ${p.stations.map((s) => `${s.place} ${s.item}`).join(" ")}`;
    return text.toLowerCase().includes(query);
  });

  return (
    <section>
      <div className="hero">
        <h1>🏛️ Memory Palace</h1>
        <p>Memorize any list by linking it to places you know and weird imaginary pictures.</p>
      </div>

      <form className="panel" onSubmit={create}>
        <h3 className="panel__title">🏗️ Build a new palace</h3>
        <div className="form-row">
          <input
            className="input"
            placeholder="Palace name (example: Spanish vocabulary)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="btn btn--primary" type="submit">
            Create
          </button>
        </div>
        <div className="emojis">
          {EMOJIS.map((em) => (
            <button
              type="button"
              key={em}
             className={`emoji-btn ${em === emoji ? "emoji-btn--active" : ""}`}
              onClick={() => setEmoji(em)}
            >
              {em}
            </button>
          ))}
        </div>
      </form>

      <div className="toolbar">
        <h2 className="section-title">My Palaces ({palaces.length})</h2>
        <input
          className="input search"
          placeholder="🔍 Search palaces and stations..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {visible.length === 0 ? (
        <p className="empty">No palaces match. Try creating a new one above 👆</p>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <PalaceCard key={p.id} palace={p} onDelete={remove} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;