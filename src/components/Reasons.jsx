import FadeIn from "./FadeIn";

function Reasons() {
  const reasons = [
    "You always make me laugh",
    "You support my dreams",
    "You understand me",
    "You make life feel lighter",
  ];

  return (
    <section>
      <FadeIn>
        <h2>Reasons I Love You</h2>
      </FadeIn>

      <div className="cards">
        {reasons.map((r, i) => (
          <FadeIn key={i}>
            <div className="card">{r}</div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

export default Reasons;
