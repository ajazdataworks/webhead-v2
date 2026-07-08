import { motion } from "framer-motion";
import {
  FaBullseye,
  FaEye,
} from "react-icons/fa";

const MissionVision = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-28">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />

      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#C8A44D]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >

          <span
            className="
              inline-flex
              rounded-full
              border
              border-blue-200
              bg-blue-50
              px-5
              py-2
              text-sm
              font-semibold
              uppercase
              tracking-[0.22em]
              text-blue-700
            "
          >
            Mission & Vision
          </span>

          <h2
            className="
              mt-6
              text-5xl
              font-black
              tracking-[-0.03em]
              text-slate-900
            "
          >
            Guided By Purpose,
            <span className="block text-blue-700">
              Driven By Innovation
            </span>
          </h2>

        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Mission */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            whileHover={{ y: -8 }}
            className="
              group
              relative
              overflow-hidden
              rounded-[32px]
              border
              border-white/70
              bg-white
              p-10
              shadow-[0_25px_70px_rgba(15,23,42,.08)]
            "
          >

            {/* Accent */}

            <div
              className="
                absolute
                left-10
                top-0
                h-1
                w-20
                rounded-full
                bg-gradient-to-r
                from-[#1D4ED8]
                to-[#C8A44D]
                transition-all
                duration-300
                group-hover:w-36
              "
            />

            <div
              className="
                mb-8
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-3xl
                bg-gradient-to-br
                from-blue-600
                to-blue-800
                text-4xl
                text-white
                transition-all
                duration-300
                group-hover:scale-110
              "
            >
              <FaBullseye />
            </div>

            <h3 className="text-4xl font-black text-slate-900">
              Our Mission
            </h3>

            <p
              className="
                mt-8
                text-lg
                leading-9
                text-slate-600
              "
            >
              To empower businesses, institutions and communities
              through intelligent technologies, enterprise software,
              research excellence and workforce development while
              delivering measurable digital transformation.
            </p>

          </motion.div>

          {/* Vision */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            whileHover={{ y: -8 }}
            className="
              group
              relative
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-gradient-to-br
              from-slate-950
              via-blue-950
              to-slate-900
              p-10
              shadow-[0_25px_70px_rgba(15,23,42,.18)]
            "
          >

            {/* Accent */}

            <div
              className="
                absolute
                left-10
                top-0
                h-1
                w-20
                rounded-full
                bg-gradient-to-r
                from-[#C8A44D]
                to-white
                transition-all
                duration-300
                group-hover:w-36
              "
            />

            <div
              className="
                mb-8
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-3xl
                bg-gradient-to-br
                from-[#C8A44D]
                to-[#E8B74C]
                text-4xl
                text-white
                transition-all
                duration-300
                group-hover:scale-110
              "
            >
              <FaEye />
            </div>

            <h3 className="text-4xl font-black text-white">
              Our Vision
            </h3>

            <p
              className="
                mt-8
                text-lg
                leading-9
                text-slate-300
              "
            >
              To become a globally recognized technology and research
              organization leading innovation in Artificial Intelligence,
              enterprise solutions, healthcare technologies and
              next-generation digital ecosystems.
            </p>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default MissionVision;