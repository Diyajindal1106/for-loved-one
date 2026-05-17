import FadeIn from "./FadeIn";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <FadeIn>
          <h1>5 Years With You ❤️</h1>
          <p>From strangers on Instagram to forever.</p>
        </FadeIn>
      </div>
    </section>
  );
}

export default Hero;
