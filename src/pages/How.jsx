import { Link } from "react-router-dom";

const steps = [
  {
    icon: "🏗️",
    title: "Pick a place you know well",
    text: "Your home, your route to school, or any place you can picture with your eyes closed. This is your palace.",
  },
  {
    icon: "📍",
    title: "Choose stations in order",
    text: "Front door, sofa, fridge... Each station holds one piece of information only.",
  },
  {
    icon: "🎬",
    title: "Link each fact to a weird picture",
    text: "The bigger, weirder and more full of action the picture is, the faster your brain locks it in. For example: a giant man in a sombrero blocking the front door.",
  },
  {
    icon: "🚶",
    title: "Walk through the palace in your mind",
    text: "Use the tour mode and review the stations in order while imagining each picture.",
  },
  {
    icon: "📝",
    title: "Test yourself",
    text: "The app asks about each place in random order and you type the answer. Repeat the quiz over several days until it sticks.",
  },
];

function How() {
  return (
    <section>
      <div className="hero">
        <h1>📖 How It Works</h1>
        <p>The Memory Palace technique (Method of Loci) in five steps.</p>
      </div>

      <div className="how">
        {steps.map((s, i) => (
          <div className="how__step" key={s.title}>
            <div className="how__icon">{s.icon}</div>
            <div>
              <h3>
                {i + 1}. {s.title}
              </h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="page-head__actions">
        <Link className="btn btn--primary" to="/">
          Start building your palace
        </Link>
      </div>
    </section>
  );
}

export default How;