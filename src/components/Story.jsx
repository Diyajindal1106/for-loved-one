import FadeIn from "./FadeIn";

function Story() {
  const moments = [
    {
      date: "1 Dec 2020",
      title: "Instagram Strangers",
      text: "A random chat that slowly turned into late night talks and bestfriend vibes.",
    },
    {
      date: "Jan 2021",
      title: "Your First Proposal",
      text: "You said, ‘Ek baar try karke dekh lo… achha nahi lagega toh chali jaana.’",
    },
    {
      date: "5 Feb 2021",
      title: "The Breakup",
      text: "Even after your efforts, I walked away.",
    },
    {
      date: "17 Feb 2021 – 12:45 AM",
      title: "Our Real Beginning",
      text: "That night, I came back… and this time, I was the one who proposed.",
    },
    {
      date: "10 Apr 2021",
      title: "First Meet & First Kiss",
      text: "Just 15 minutes together… but a memory for life.",
    },
    {
      date: "Aug 2021",
      title: "Second Meet",
      text: "Another memory added to our story.",
    },
    {
      date: "28 Sep 2021",
      title: "You Met My Mom",
      text: "The day you came home and met my mom.",
    },
    {
      date: "25 Jul 2022",
      title: "Your Surprise Visit",
      text: "You came to Delhi and surprised me.",
    },
    {
      date: "2022 – 2025",
      title: "Fights, Love, and Us",
      text: "We fought, but we never left each other.",
    },
    {
      date: "17 Feb 2026",
      title: "Five Years Later",
      text: "And I’d still choose you.",
    },
  ];

  return (
    <section>
      <h2>Our Journey</h2>

      <div className="story-grid">
        {moments.map((moment, index) => (
          <FadeIn key={index}>
            <div className="story-box">
              <div className="story-icon">❤️</div>
              <span className="story-date">{moment.date}</span>
              <h3>{moment.title}</h3>
              <p>{moment.text}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

export default Story;
