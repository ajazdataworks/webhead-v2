const PrivacyPolicy = () => {
  return (
    <section className="bg-white pt-40 pb-24">
      <div className="mx-auto max-w-5xl px-6">

        <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
          Legal
        </span>

        <h1 className="mt-6 text-5xl font-black text-slate-900">
          Privacy Policy
        </h1>

        <p className="mt-3 text-slate-500">
          Last Updated: July 2026
        </p>

        <div className="mt-12 space-y-10 text-slate-700 leading-8">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Introduction
            </h2>

            <p className="mt-4">
              Webhead Technologies respects your privacy. This Privacy Policy explains
              how we collect, use, store and protect information submitted through our
              website and digital services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Information We Collect
            </h2>

            <ul className="mt-4 list-disc pl-6 space-y-2">
              <li>Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>Company Information</li>
              <li>Messages submitted through contact forms</li>
              <li>Technical information such as browser and device data</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              How We Use Information
            </h2>

            <ul className="mt-4 list-disc pl-6 space-y-2">
              <li>Respond to enquiries.</li>
              <li>Provide requested services.</li>
              <li>Improve website performance.</li>
              <li>Maintain website security.</li>
              <li>Communicate important service updates.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Data Security
            </h2>

            <p className="mt-4">
              We apply reasonable administrative and technical safeguards to help
              protect information. However, no internet transmission or storage
              system can be guaranteed completely secure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Contact
            </h2>

            <p className="mt-4">
              Email: info@webhead.co.in
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PrivacyPolicy;