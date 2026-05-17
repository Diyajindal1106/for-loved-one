function Hearts() {
  const hearts = Array.from({ length: 15 });

  return (
    <div className="hearts">
      {hearts.map((_, i) => (
        <div
          key={i}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${5 + Math.random() * 5}s`,
            fontSize: `${15 + Math.random() * 20}px`,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}

export default Hearts;
