import FadeIn from "./FadeIn";

function Letter() {
  return (
    <section className="letter">
      <FadeIn>
        <h2>My Letter to You</h2>
      </FadeIn>

      <FadeIn>
        <p>
          These five years with you have been full of memories I never want to forget.
          From random Instagram chats to late-night talks, from fights to hugs,
          from awkward first kisses to real love…
          You’ve been there through everything.
          <br /><br />
          Five years later, we’re still here.
          And if life gives me another chance,
          I’d still choose you. Every single time.
        </p>
      </FadeIn>
    </section>
  );
}

export default Letter;
