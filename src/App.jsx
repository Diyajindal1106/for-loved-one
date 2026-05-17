import { useState } from "react";
import Intro from "./components/Intro";

import MusicPlayer from "./components/MusicPlayer";
import Hearts from "./components/Hearts";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Memories from "./components/Memories";
import Secret from "./components/Secret";
import Reasons from "./components/Reasons";
import Letter from "./components/Letter";
import Finale from "./components/Finale";

import "./styles.css";

function App() {
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return <Intro onEnter={() => setEntered(true)} />;
  }

  return (
    <div>
      <MusicPlayer />
      <Hearts />
      <Hero />
      <Story />
      <Memories />
      <Secret />
      <Reasons />
      <Letter />
      <Finale />
    </div>
  );
}

export default App;
