import {
  FaShieldAlt,
  FaGlobeAsia,
  FaUsers,
  FaHandshake,
} from "react-icons/fa";

import {
  FaArrowTrendUp,
  FaClock,
} from "react-icons/fa6";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import SectionDivider from "../ui/SectionDivider";
import GlassCard from "../ui/GlassCard";

const benefits = [
  {
    icon: FaArrowTrendUp,
    title: "Accelerated Growth",
    description:
      "Leverage modern technology to improve efficiency, productivity and business performance.",
  },
  {
    icon: FaShieldAlt,
    title: "Enterprise Security",
    description:
      "Secure, scalable and compliant solutions built using industry best practices.",
  },
  {
    icon: FaClock,
    title: "Faster Delivery",
    description:
      "Reduce implementation time through agile development and proven delivery methodologies.",
  },
  {
    icon: FaUsers,
    title: "Expert Professionals",
    description:
      "A multidisciplinary team delivering software engineering, consulting and workforce solutions.",
  },
  {
    icon: FaGlobeAsia,
    title: "India & GCC Presence",
    description:
      "Supporting organizations across India and GCC with regional expertise and global standards.",
  },
  {
    icon: FaHandshake,
    title: "Long-Term Partnership",
    description:
      "Building trusted relationships focused on continuous innovation and sustainable success.",
  },
];

const EnterpriseBenefits = () => {
  return (
    <section className="py-16 lg:py-20">
      <Container>

        <SectionHeading
          badge="ENTERPRISE BENEFITS"
          title="Delivering Measurable"
          highlight="Business Value"
          subtitle="Every engagement is designed to create long-term value through technology, innovation, skilled workforce and strategic consulting."
        />

        <SectionDivider
          width="sm"
          icon
          className="py-8"
        />

        <div
          className="
            mt-12
            grid
            gap-8
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <GlassCard
                key={benefit.title}
                variant="premium"
                glow
                padding="p-7"
                className="h-full"
              >
                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-blue-50
                    text-blue-700
                    transition-all
                    duration-500
                    group-hover:bg-blue-700
                    group-hover:text-white
                    group-hover:scale-110
                  "
                >
                  <Icon size={28} />
                </div>

                <h3
                  className="
                    mt-6
                    text-xl
                    font-bold
                    text-slate-900
                  "
                >
                  {benefit.title}
                </h3>

                <div
                  className="
                    mt-4
                    h-1
                    w-12
                    rounded-full
                    bg-linear-to-r
                    from-[#C8A44D]
                    via-[#E8C86A]
                    to-[#C8A44D]
                  "
                />

                <p
                  className="
                    mt-5
                    text-[15px]
                    leading-7
                    text-slate-600
                  "
                >
                  {benefit.description}
                </p>

              </GlassCard>
            );
          })}
        </div>

      </Container>
    </section>
  );
};

export default EnterpriseBenefits;