import { useState } from "react";

function StationForm({ onAdd }) {
  const [place, setPlace] = useState("");
  const [item, setItem] = useState("");
  const [image, setImage] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!place.trim() || !item.trim()) return;
    onAdd({ place: place.trim(), item: item.trim(), image: image.trim() });
    setPlace("");
    setItem("");
    setImage("");
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h3 className="panel__title">➕ Add a new station</h3>

      <label className="label">Place in the palace</label>
      <input
        className="input"
        placeholder="Example: Front door"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />

      <label className="label">What you want to remember</label>
      <input
        className="input"
        placeholder="Example: Hola = Hello"
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />

      <label className="label">
        Imaginary story (the weirder it is, the faster you will remember it)
      </label>
      <textarea
        className="input"
        rows="3"
        placeholder="Example: A giant man in a sombrero blocks the door and shouts HOLA at you"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button className="btn btn--primary" type="submit">
        Add station
      </button>
    </form>
  );
}

export default StationForm;