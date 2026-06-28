import FloatingGlow from "./FloatingGlow";
import SectionPattern from "./SectionPattern";

const SectionBackground = ({
  children,
  className = "",
  pattern = false,
  blueGlow = false,
  goldGlow = false,
}) => {
  return (
    <section
      className={`
        relative
        overflow-hidden
        ${className}
      `}
    >
      {pattern && <SectionPattern />}

      {blueGlow && (
        <FloatingGlow
          color="blue"
          size="xl"
          position="-left-40 top-10"
        />
      )}

      {goldGlow && (
        <FloatingGlow
          color="gold"
          size="lg"
          position="-right-24 bottom-0"
        />
      )}

      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
};

export default SectionBackground;