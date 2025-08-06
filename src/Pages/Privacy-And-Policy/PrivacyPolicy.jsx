import React from "react";
import { Link } from "react-router-dom";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";

const PrivacyPolicy = () => {
  return (
    <>
      <ServiceHero
        headLine={`We Works for Client's Benefit`}
        subHeadLine={"Choose Your Best Service"}
      />
      <div className="min-h-screen bg-white text-black">
        {/* 🔒 Banner */}
        <div className="w-full bg-black text-white py-6 text-center">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="text-sm text-gray-300 mt-2">
            Your privacy matters to us.
          </p>
        </div>

        {/* 📄 Policy Content */}
        <div className="max-w-4xl mx-auto p-6">
          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              1. Information We Collect
            </h2>
            <p className="font-medium">
              We may collect personal data such as your name, email address, and
              other details when you use our services, fill out forms, or
              interact with our website.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              2. How We Use Your Information
            </h2>
            <p className="font-medium">
              Your information helps us provide, personalize, and improve our
              services. We do not sell or rent your data to third parties.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              3. Data Security
            </h2>
            <p className="font-medium">
              We implement appropriate security measures to protect your
              personal information from unauthorized access or disclosure.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              4. Cookies
            </h2>
            <p className="font-medium">
              We may use cookies to enhance your experience. You can disable
              cookies through your browser settings if you prefer.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              5. Your Rights
            </h2>
            <p className="font-medium">
              You have the right to access, modify, or delete your personal
              information. Contact us to make such requests.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              6. Changes to This Policy
            </h2>
            <p className="font-medium">
              We may update our privacy policy from time to time. We encourage
              you to review this page regularly.
            </p>
          </section>

          <section>
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              7. Contact Us
            </h2>
            <p className="font-medium">
              If you have questions or concerns about this policy, email us at{" "}
              <a
                href="mailto:info@zakeritsolutions.com"
                className="underline"
                style={{ color: "#07612F" }}
              >
                info@zakeritsolutions.com
              </a>
              .
            </p>
          </section>

          <div className="mt-10">
            <Link
              to="/"
              onClick={() => scrollTo(0, 0)}
              className="inline-block px-6 py-2 rounded-md border-2"
              style={{ borderColor: "#07612F", color: "#07612F" }}
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
