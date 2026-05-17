import { motion } from "framer-motion";

function Intro({ onEnter }) {
  return (
    <motion.div
      className="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="intro-content">
        <h1>For Someone Special ❤️</h1>
        <p>A small surprise waiting for you…</p>
        <button onClick={onEnter}>Tap to Open Our Story</button>
      </div>
    </motion.div>
  );
}

export default Intro;
