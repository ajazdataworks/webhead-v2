const Terms = () => {
  return (
    <section className="bg-white pt-40 pb-24">
      <div className="mx-auto max-w-5xl px-6">

        {/* Header */}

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
            tracking-[0.18em]
            text-blue-700
          "
        >
          Legal
        </span>

        <h1
          className="
            mt-6
            text-5xl
            font-black
            text-slate-900
          "
        >
          Terms & Conditions
        </h1>

        <p className="mt-3 text-slate-500">
          Last Updated: July 2026
        </p>

        {/* Content */}

        <div className="mt-12 space-y-10 leading-8 text-slate-700">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Acceptance of Terms
            </h2>

            <p className="mt-4">
              By accessing or using the Webhead Technologies website,
              you agree to comply with these Terms & Conditions.
              If you do not agree with any part of these terms,
              please discontinue use of the website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Website Usage
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6">
              <li>Use this website only for lawful purposes.</li>
              <li>Do not attempt unauthorized access to our systems.</li>
              <li>Do not distribute malicious software or harmful content.</li>
              <li>Do not interfere with website functionality.</li>
              <li>Respect applicable intellectual property laws.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Intellectual Property
            </h2>

            <p className="mt-4">
              Unless otherwise stated, all content including text,
              graphics, software, branding, logos, research materials,
              documents and designs remain the intellectual property
              of Webhead Technologies and are protected by applicable
              copyright and trademark laws.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              External Links
            </h2>

            <p className="mt-4">
              This website may contain links to third-party websites.
              Webhead Technologies is not responsible for the content,
              availability or privacy practices of external websites.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Disclaimer
            </h2>

            <p className="mt-4">
              Information published on this website is provided for
              general informational purposes only. While we strive
              for accuracy, we do not guarantee that all information
              is complete, current or free from errors.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Limitation of Liability
            </h2>

            <p className="mt-4">
              To the fullest extent permitted by applicable law,
              Webhead Technologies shall not be liable for any
              indirect, incidental, consequential or special damages
              arising from the use or inability to use this website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Changes to Terms
            </h2>

            <p className="mt-4">
              We reserve the right to update these Terms &
              Conditions at any time. Continued use of the website
              after changes are published constitutes acceptance
              of the updated terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Governing Law
            </h2>

            <p className="mt-4">
              These Terms & Conditions shall be governed by the
              applicable laws of India. Any disputes shall be
              subject to the jurisdiction of competent courts
              within India.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Contact Information
            </h2>

            <p className="mt-4">
              Webhead Technologies
              <br />
              Email: info@webhead.co.in
              <br />
              Phone: +91 9103554208
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Terms;