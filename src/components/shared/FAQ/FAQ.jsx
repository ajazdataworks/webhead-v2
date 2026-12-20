import { Link } from "react-router-dom";
import { FaArrowRight, FaComments } from "react-icons/fa";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import SectionDivider from "../ui/SectionDivider";
import FAQItem from "./FAQItem";
import faqData from "./faqData";

const FAQ = ({
  badge = "FREQUENTLY ASKED QUESTIONS",
  title = "Questions?",
  highlight = "We've Got Answers",
  subtitle = "Find answers to the most common questions about our enterprise technology solutions, consulting services, research collaborations, and workforce offerings.",
  data = faqData,
}) => {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/90 bg-gradient-to-b from-[#EEF2F7] via-[#F8FAFC] to-[#E6F0FA] py-12 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-orange-200/35 blur-3xl"
      />

      <Container className="relative z-10">
        <SectionHeading
          badge={badge}
          title={title}
          highlight={highlight}
          subtitle={subtitle}
        />

        <SectionDivider width="sm" icon className="py-6" />

        <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-start lg:gap-7">
          {/* FAQ List */}
          <div className="space-y-3">
            {data.map((item) => (
              <FAQItem key={item.id} item={item} />
            ))}
          </div>

          {/* Sticky Contact Card */}
          <aside className="relative overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.08)] sm:p-7 lg:sticky lg:top-28">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
            />

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-[#DFF2FF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
                <FaComments className="text-[10px] text-[#F26522]" />
                Need More Help?
              </span>
              <span className="inline-flex rounded-full bg-[#C81E2B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                India &amp; GCC
              </span>
            </div>

            <h3 className="font-display mt-4 text-2xl font-bold text-slate-900">
              Let&apos;s Talk
            </h3>

            <p className="mt-2.5 text-sm leading-6 text-slate-600">
              Our experts are ready to understand your business requirements,
              research goals, or training needs and recommend the right path
              forward.
            </p>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-consultation"))
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(242,101,34,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(242,101,34,0.42)]"
              >
                <span>Schedule Consultation</span>
                <FaArrowRight className="text-xs" />
              </button>

              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-slate-300 bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-white hover:text-[#0369A1]"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
};

export default FAQ;