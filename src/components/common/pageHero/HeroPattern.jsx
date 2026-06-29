const HeroPattern = () => {
  return (
    <>
      {/* Left Glow */}

      <div
        className="
          absolute
          -left-32
          top-0
          h-96
          w-96
          rounded-full
          bg-blue-500/10
          blur-[140px]
        "
      />

      {/* Right Glow */}

      <div
        className="
          absolute
          -right-28
          bottom-0
          h-80
          w-80
          rounded-full
          bg-[#C8A44D]/15
          blur-[140px]
        "
      />

      {/* Decorative Circles */}

      <div className="absolute left-24 top-20 h-3 w-3 rounded-full bg-blue-400/40" />

      <div className="absolute right-32 top-32 h-2 w-2 rounded-full bg-[#C8A44D]/50" />

      <div className="absolute bottom-20 left-1/3 h-4 w-4 rounded-full bg-blue-300/30" />
    </>
  );
};

export default HeroPattern;