import { Link } from "react-router-dom";
import Container from "../components/common/Container";

const Terms = () => {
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
              Terms &amp;{" "}
              <span className="bg-gradient-to-r from-[#F26522] via-[#EA580C] to-[#C81E2B] bg-clip-text text-transparent">
                Conditions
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
                  Acceptance of Terms
                </h2>
                <p className="mt-2.5">
                  By accessing or using the Webhead Technologies website, you
                  agree to comply with these Terms &amp; Conditions. If you do
                  not agree with any part of these terms, please discontinue use
                  of the website.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#F26522]" />
                  Website Usage
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-[#F26522]">
                  <li>Use this website only for lawful purposes.</li>
                  <li>Do not attempt unauthorized access to our systems.</li>
                  <li>Do not distribute malicious software or harmful content.</li>
                  <li>Do not interfere with website functionality.</li>
                  <li>Respect applicable intellectual property laws.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#C81E2B]" />
                  Intellectual Property
                </h2>
                <p className="mt-2.5">
                  Unless otherwise stated, all content including text, graphics,
                  software, branding, logos, research materials, documents, and
                  designs remain the intellectual property of Webhead Technologies
                  and are protected by applicable copyright and trademark laws.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#0369A1]" />
                  External Links
                </h2>
                <p className="mt-2.5">
                  This website may contain links to third-party websites. Webhead
                  Technologies is not responsible for the content, availability,
                  or privacy practices of external websites.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#F26522]" />
                  Disclaimer
                </h2>
                <p className="mt-2.5">
                  Information published on this website is provided for general
                  informational purposes only. While we strive for accuracy, we
                  do not guarantee that all information is complete, current, or
                  free from errors.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#C81E2B]" />
                  Limitation of Liability
                </h2>
                <p className="mt-2.5">
                  To the fullest extent permitted by applicable law, Webhead
                  Technologies shall not be liable for any indirect, incidental,
                  consequential, or special damages arising from the use or
                  inability to use this website.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#0369A1]" />
                  Changes to Terms
                </h2>
                <p className="mt-2.5">
                  We reserve the right to update these Terms &amp; Conditions at
                  any time. Continued use of the website after changes are
                  published constitutes acceptance of the updated terms.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#F26522]" />
                  Governing Law
                </h2>
                <p className="mt-2.5">
                  These Terms &amp; Conditions shall be governed by the
                  applicable laws of India. Any disputes shall be subject to the
                  jurisdiction of competent courts within India.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-sky-200 bg-[#DFF2FF]/55 p-5">
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                  <span className="h-4 w-1 rounded-full bg-[#0369A1]" />
                  Contact Information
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

export default Terms;