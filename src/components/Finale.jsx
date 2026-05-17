import { useState } from "react";
import FadeIn from "./FadeIn";
import confetti from "canvas-confetti";

function Finale() {
  const [show, setShow] = useState(false);

  const handleClick = () => {
    setShow(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <section>
      {!show ? (
        <FadeIn>
          <button onClick={handleClick}>
            Click for Your Surprise
          </button>
        </FadeIn>
      ) : (
        <FadeIn>
          <h2>Happy 5 Years Together ❤️</h2>
        </FadeIn>
      )}
    </section>
  );
}

export default Finale;
