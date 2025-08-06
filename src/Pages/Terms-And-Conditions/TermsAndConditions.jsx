import React from "react";
import { Link } from "react-router-dom";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";

const TermsAndConditions = () => {
  return (
    <section>
      <ServiceHero headLine={'Choose Our Service'} subHeadLine={'Read carefully terms and conditions, if you have any doubts of us'} />
      <div className="min-h-screen bg-white text-black">
        {/* 🔥 Full-Width Banner */}
        <div className="w-full bg-black text-white py-6 text-center">
          <h1 className="text-4xl font-bold">Terms & Conditions</h1>
          <p className="text-sm text-gray-300 mt-2">
            Please read carefully before using our services.
          </p>
        </div>

        {/* 📄 T&C Content */}
        <div className="max-w-4xl mx-auto p-6">
          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              1. Acceptance of Terms
            </h2>
            <p className="font-medium">
              By accessing or using our services, you agree to be bound by these
              terms. If you do not agree, please do not use our website or
              services.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              2. Use of Service
            </h2>
            <p className="font-medium">
              You agree to use the services only for lawful purposes and in a
              way that does not infringe upon the rights of others.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              3. Privacy
            </h2>
            <p className="font-medium">
              Please refer to our{" "}
              <Link
                to="/privacy-policy"
                className="underline"
                style={{ color: "#07612F" }}
              >
                Privacy Policy
              </Link>{" "}
              to understand how we collect, use, and protect your information.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              4. Changes to Terms
            </h2>
            <p className="font-medium">
              We reserve the right to modify these terms at any time. You are
              encouraged to review them periodically.
            </p>
          </section>

          <section className="mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#07612F" }}
            >
              5. Contact Us
            </h2>
            <p className="font-medium">
              For questions about these terms, please email{" "}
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
    </section>
  );
};

export default TermsAndConditions;
