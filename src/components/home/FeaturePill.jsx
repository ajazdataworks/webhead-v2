const FeaturePill = ({ text }) => {
  return (
    <div
      className="
        inline-flex
        items-center
        rounded-full
        bg-blue-50
        border
        border-blue-100
        px-4
        py-2
        text-sm
        font-semibold
        text-slate-700
        transition-all
        duration-300
        hover:bg-blue-100
      "
    >
      <span className="mr-2 text-green-600">✔️</span>
      {text}
    </div>
  );
};

export default FeaturePill;