import { useState, useEffect } from "react";
import FadeIn from "./FadeIn";

function Memories() {
  const photos = [
    { src: "/img1.jpg", caption: "when i came rohtak for the 1st time \n  one of our best pic..!❤️" },
    { src: "/img2.jpg", caption: "look at me, \n whenever i'm with my glow is different 😚 " },
    { src: "/img3.jpg", caption: "my forever favourite 💗" },
    { src: "/img4.jpg", caption: "this picture indicate..\n we don't have to be perfect, we just have to be us😍" },
    { src: "/img6.jpg", caption: "you are my today and all of my tomorrows😘❤️" },
  ];

  const [selected, setSelected] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  // Auto slideshow
  useEffect(() => {
    if (selected !== null) {
      const interval = setInterval(() => {
        setSlideIndex((prev) => (prev + 1) % photos.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [selected, photos.length]);

  return (
    <section className="memories">
      <FadeIn>
        <h2>Our Memories</h2>
      </FadeIn>

      <div className="polaroid-gallery">
        {photos.map((photo, index) => (
          <FadeIn key={index}>
            <div
              className="polaroid"
              onClick={() => {
                setSelected(photo);
                setSlideIndex(index);
              }}
            >
              <img src={photo.src} alt="memory" />
              <p className="caption">{photo.caption}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Slideshow viewer */}
      {selected && (
        <div
          className="lightbox"
          onClick={() => setSelected(null)}
        >
          <div className="lightbox-content">
            <img
              src={photos[slideIndex].src}
              alt="memory"
            />
            <p className="lightbox-caption">
              {photos[slideIndex].caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Memories;
