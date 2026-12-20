import { Link } from "react-router-dom";
import Container from "../components/common/Container";

const CookiePolicy = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#E3F1FF] via-[#F8FAFC] to-[#EEF2F7] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-20">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#F26522]/15 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border-2 border-slate-300/90 bg-white/95 shadow-[0_16px_42px_rgba(15,23,42,0.08)]">
          {/* Top Accent Bar */}
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
          />

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            {/* Header */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-[#DFF2FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0369A1]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#F26522]"
                />
                Legal
              </span>
              <span className="inline-flex rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                Last Updated: July 2026
              </span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-extrabold tracking-[-0.03em] text-slate-900 sm:text-4xl lg:text-5xl">
              Cookie{" "}
              <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                Policy
              </span>
            </h1>

            <p className="mt-2.5 text-sm font-medium text-slate-500">
              Effective for Webhead Technologies digital properties across India
              and the GCC.
            </p>

            {/* Content */}
            <div className="mt-8 space-y-6 text-sm leading-7 text-slate-700 sm:text-[15px]">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#0369A1]" />
                  What Are Cookies?
                </h2>
                <p className="mt-2.5">
                  Cookies are small text files stored on your device by your web
                  browser. They help websites function properly, remember user
                  preferences, and improve the overall browsing experience.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#F26522]" />
                  How We Use Cookies
                </h2>
                <p className="mt-2.5">
                  Webhead Technologies uses cookies to enhance website
                  performance, understand visitor interactions, and improve our
                  digital services.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#C81E2B]" />
                  Types of Cookies
                </h2>

                <ul className="mt-3 list-disc space-y-2.5 pl-5 marker:text-[#F26522]">
                  <li>
                    <strong className="text-slate-900">Essential Cookies:</strong>{" "}
                    Required for the website to operate correctly.
                  </li>
                  <li>
                    <strong className="text-slate-900">
                      Performance Cookies:
                    </strong>{" "}
                    Help us understand website performance and improve user
                    experience.
                  </li>
                  <li>
                    <strong className="text-slate-900">Analytics Cookies:</strong>{" "}
                    Collect anonymous usage information to improve website
                    functionality.
                  </li>
                  <li>
                    <strong className="text-slate-900">
                      Preference Cookies:
                    </strong>{" "}
                    Remember your language and display preferences where
                    applicable.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#0369A1]" />
                  Third-Party Cookies
                </h2>
                <p className="mt-2.5">
                  Some trusted third-party services integrated with our website
                  may place cookies in accordance with their own privacy
                  policies. We encourage users to review the privacy policies of
                  those providers.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#F26522]" />
                  Managing Cookies
                </h2>
                <p className="mt-2.5">
                  Most web browsers allow you to manage, restrict, or delete
                  cookies through browser settings. Disabling certain cookies may
                  affect the functionality of some features on this website.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#C81E2B]" />
                  Updates to This Policy
                </h2>
                <p className="mt-2.5">
                  We may revise this Cookie Policy periodically to reflect changes
                  in technology, legal requirements, or our services. Updated
                  versions will always be published on this page.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-sky-200 bg-[#DFF2FF]/55 p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#0369A1]" />
                  Contact Us
                </h2>

                <div className="mt-2.5 space-y-1 text-slate-800">
                  <p className="font-bold text-slate-900">
                    Webhead Technologies
                  </p>
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:info@webhead.co.in"
                      className="font-semibold text-[#0369A1] underline-offset-2 hover:text-[#F26522] hover:underline"
                    >
                      info@webhead.co.in
                    </a>
                  </p>
                  <p>
                    Phone:{" "}
                    <a
                      href="tel:+919103554208"
                      className="font-semibold text-[#0369A1] underline-offset-2 hover:text-[#F26522] hover:underline"
                    >
                      +91 9103554208
                    </a>
                  </p>
                  <p>
                    Website:{" "}
                    <Link
                      to="/"
                      className="font-semibold text-[#0369A1] underline-offset-2 hover:text-[#F26522] hover:underline"
                    >
                      https://webhead.co.in
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CookiePolicy;