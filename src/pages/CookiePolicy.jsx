const CookiePolicy = () => {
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
          Cookie Policy
        </h1>

        <p className="mt-3 text-slate-500">
          Last Updated: July 2026
        </p>

        {/* Content */}

        <div className="mt-12 space-y-10 leading-8 text-slate-700">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              What Are Cookies?
            </h2>

            <p className="mt-4">
              Cookies are small text files stored on your device by
              your web browser. They help websites function properly,
              remember user preferences and improve the overall browsing
              experience.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              How We Use Cookies
            </h2>

            <p className="mt-4">
              Webhead Technologies uses cookies to enhance website
              performance, understand visitor interactions and improve
              our digital services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Types of Cookies
            </h2>

            <ul className="mt-4 list-disc space-y-3 pl-6">

              <li>
                <strong>Essential Cookies:</strong> Required for the
                website to operate correctly.
              </li>

              <li>
                <strong>Performance Cookies:</strong> Help us understand
                website performance and improve user experience.
              </li>

              <li>
                <strong>Analytics Cookies:</strong> Collect anonymous
                usage information to improve website functionality.
              </li>

              <li>
                <strong>Preference Cookies:</strong> Remember your
                language and display preferences where applicable.
              </li>

            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Third-Party Cookies
            </h2>

            <p className="mt-4">
              Some trusted third-party services integrated with our
              website may place cookies in accordance with their own
              privacy policies. We encourage users to review the privacy
              policies of those providers.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Managing Cookies
            </h2>

            <p className="mt-4">
              Most web browsers allow you to manage, restrict or delete
              cookies through browser settings. Disabling certain cookies
              may affect the functionality of some features on this
              website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Updates to This Policy
            </h2>

            <p className="mt-4">
              We may revise this Cookie Policy periodically to reflect
              changes in technology, legal requirements or our services.
              Updated versions will always be published on this page.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Contact Us
            </h2>

            <p className="mt-4">
              <strong>Webhead Technologies</strong>
              <br />
              Email: info@webhead.co.in
              <br />
              Phone: +91 9103554208
              <br />
              Website: https://webhead.co.in
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CookiePolicy;