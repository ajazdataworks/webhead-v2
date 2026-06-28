import {
  FaGlobeAsia,
  FaBuilding,
} from "react-icons/fa";

import GlobalStats from "./GlobalStats";

const countries = [
  {
    flag: "india.svg",
    title: "India",
    position: "top-6 left-1/2 -translate-x-1/2",
  },
  {
    flag: "saudi-arabia.svg",
    title: "Saudi Arabia",
    position: "top-24 left-6",
  },
  {
    flag: "uae.svg",
    title: "UAE",
    position: "top-24 right-6",
  },
  {
    flag: "qatar.svg",
    title: "Qatar",
    position: "bottom-28 left-6",
  },
  {
    flag: "oman.svg",
    title: "Oman",
    position: "bottom-28 right-6",
  },
  {
    flag: "kuwait.svg",
    title: "Kuwait",
    position: "bottom-6 left-1/3",
  },
  {
    flag: "bahrain.svg",
    title: "Bahrain",
    position: "bottom-6 right-1/3",
  },
];

const GlobalIllustration = () => {
  return (
    <div className="flex flex-col items-center">

      <div
        className="
          relative
          flex
          h-140
          w-full
          items-center
          justify-center
        "
      >

        {/* Blue Glow */}

        <div className="absolute h-96 w-96 rounded-full bg-blue-100/30 blur-[130px]" />

        {/* Gold Glow */}

        <div className="absolute h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[110px]" />

        {/* Outer Rings */}

        <div className="absolute h-105 w-105 rounded-full border border-blue-100" />

        <div className="absolute h-90 w-90 rounded-full border border-dashed border-blue-200" />

        {/* Center */}

        <div
          className="
            relative
            z-20
            flex
            h-56
            w-56
            flex-col
            items-center
            justify-center
            rounded-full
            bg-linear-to-br
            from-blue-900
            via-blue-800
            to-slate-900
            shadow-2xl
          "
        >

          <FaBuilding
            className="text-5xl text-[#F4D06F]"
          />

          <h3 className="mt-4 text-3xl font-bold text-white">
            WEBHEAD
          </h3>

          <p className="mt-2 text-sm text-blue-100">
            Global Technology Partner
          </p>

        </div>

        {/* Countries */}

        {countries.map((item) => (

          <div
            key={item.title}
            className={`absolute ${item.position}`}
          >

            <div
              className="
                flex
                w-28
                flex-col
                items-center
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-4
                shadow-lg
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-[#C8A44D]
              "
            >

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  bg-blue-50
                "
              >

                <FaGlobeAsia
                  className="text-blue-700"
                />

              </div>

              <p
                className="
                  mt-3
                  text-center
                  text-xs
                  font-semibold
                  text-slate-700
                "
              >
                {item.title}
              </p>

            </div>

          </div>

        ))}

      </div>

      <GlobalStats />

    </div>
  );
};

export default GlobalIllustration;