import CTAButtons from "./CTAButtons";

const pillars = [
  "Enterprise Technology",
  "Workforce Solutions",
  "Research & Innovation",
  "Strategic Consulting",
];

const CTAContent = () => {
  return (
    <div className="relative z-10 mx-auto max-w-3xl text-center">
      {/* Eyebrow Badge */}
      <span
        className="
          inline-flex
          items-center
          gap-2
          rounded-full
          border
          border-sky-400/25
          bg-sky-400/10
          px-3.5
          py-1
          text-[11px]
          font-semibold
          uppercase
          tracking-[0.18em]
          text-sky-300
        "
      >
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
        Let&apos;s Build the Future Together
      </span>

      {/* Heading */}
      <h2
        className="
          font-display
          mt-4
          text-2xl
          font-bold
          leading-[1.15]
          tracking-[-0.025em]
          text-white
          sm:text-3xl
          lg:text-[38px]
        "
      >
        Empowering Organizations Through{" "}
        <span className="block bg-gradient-to-r from-sky-300 via-blue-200 to-indigo-300 bg-clip-text text-transparent">
          Technology, Talent &amp; Innovation
        </span>
      </h2>

      {/* Description */}
      <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-6 text-slate-300 sm:text-[15px] sm:leading-7">
        Whether you&apos;re looking to accelerate digital transformation,
        strengthen your workforce, advance research initiatives, or build
        enterprise-grade technology solutions, Webhead Technologies is ready to
        partner with you across India and the GCC region.
      </p>

      {/* Compact Pillar Strip */}
      <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2">
        {pillars.map((pillar) => (
          <span
            key={pillar}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200"
          >
            {pillar}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mt-7">
        <CTAButtons />
      </div>
    </div>
  );
};

export default CTAContent;