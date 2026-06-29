import {
  FaCheckCircle,
  FaLightbulb,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

import Container from "../common/Container";
import GlassCard from "../ui/GlassCard";
import SectionHeading from "../common/SectionHeading";
import SectionDivider from "../ui/SectionDivider";

const features = [
  {
    icon: FaLightbulb,
    title: "Innovation Driven",
    description:
      "Modern AI, cloud and enterprise technologies designed for future-ready organizations.",
  },
  {
    icon: FaShieldAlt,
    title: "Secure & Reliable",
    description:
      "Enterprise-grade architecture built with security, scalability and long-term reliability.",
  },
  {
    icon: FaUsers,
    title: "Expert Team",
    description:
      "Experienced professionals delivering consulting, software engineering and workforce solutions.",
  },
  {
    icon: FaCheckCircle,
    title: "Business Focused",
    description:
      "Every solution is aligned with measurable business outcomes and organizational growth.",
  },
];

const WhyChooseSolutions = () => {
  return (
    <section className="py-16 lg:py-20">

      <Container>

        <SectionHeading
          badge="WHY CHOOSE WEBHEAD"
          title="Technology Solutions"
          highlight="Built Around Your Business"
          subtitle="We combine enterprise technology, innovation and strategic consulting to deliver practical solutions that create measurable value."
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
            md:grid-cols-2
          "
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <GlassCard
                key={feature.title}
                variant="premium"
                glow
                padding="p-8"
              >
                <div className="flex gap-5">

                  <div
                    className="
                      flex
                      h-16
                      w-16
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      bg-blue-50
                      text-blue-700
                      transition-all
                      duration-500
                      group-hover:bg-blue-700
                      group-hover:text-white
                    "
                  >
                    <Icon size={28} />
                  </div>

                  <div>

                    <h3
                      className="
                        text-xl
                        font-bold
                        text-slate-900
                      "
                    >
                      {feature.title}
                    </h3>

                    <p
                      className="
                        mt-4
                        leading-7
                        text-slate-600
                      "
                    >
                      {feature.description}
                    </p>

                  </div>

                </div>
              </GlassCard>
            );
          })}
        </div>

      </Container>

    </section>
  );
};

export default WhyChooseSolutions;