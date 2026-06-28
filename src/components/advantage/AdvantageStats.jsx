const stats = [
  {
    value: "AI",
    label: "Innovation First",
  },
  {
    value: "India + GCC",
    label: "Regional Presence",
  },
  {
    value: "8+",
    label: "Industry Domains",
  },
  {
    value: "100%",
    label: "Client Commitment",
  },
];

const AdvantageStats = () => {
  return (
    <div
      className="
        mt-12
        grid
        w-full
        grid-cols-2
        gap-5
        lg:grid-cols-4
      "
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="
            rounded-2xl
            border
            border-slate-200
            bg-white/80
            p-6
            text-center
            shadow-sm
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-[#C8A44D]
            hover:shadow-lg
          "
        >
          <h3
            className="
              text-3xl
              font-bold
              text-blue-900
            "
          >
            {stat.value}
          </h3>

          <p
            className="
              mt-2
              text-sm
              font-medium
              text-slate-600
            "
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AdvantageStats;