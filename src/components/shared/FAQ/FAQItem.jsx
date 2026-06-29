import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

import GlassCard from "../../ui/GlassCard";

const FAQItem = ({ item }) => {
  const [open, setOpen] = useState(false);

  return (
    <GlassCard
      padding="p-6"
      className="mb-5"
    >
      <button
        onClick={() => setOpen(!open)}
        className="
          flex
          w-full
          items-center
          justify-between
          gap-4
          text-left
        "
      >
        <h3
          className="
            text-lg
            font-semibold
            text-slate-900
          "
        >
          {item.question}
        </h3>

        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-blue-50
            text-blue-700
          "
        >
          {open ? <FaMinus /> : <FaPlus />}
        </div>
      </button>

      {open && (
        <p
          className="
            mt-5
            leading-8
            text-slate-600
          "
        >
          {item.answer}
        </p>
      )}
    </GlassCard>
  );
};

export default FAQItem;