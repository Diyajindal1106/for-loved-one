import { useState } from "react";
import FadeIn from "./FadeIn";

function Secret() {
  const [show, setShow] = useState(false);

  return (
    <section>
      {!show ? (
        <FadeIn>
          <button onClick={() => setShow(true)}>
            Open Secret Message
          </button>
        </FadeIn>
      ) : (
        <FadeIn>
          <p style={{ maxWidth: "600px", margin: "30px auto" }}>
            No matter how much we fight, how many times we get mad at each other,
            or how life changes…
            I just want you to know one thing.
            You are my home, my safe place, and my favorite person.
          </p>
        </FadeIn>
      )}
    </section>
  );
}

export default Secret;
