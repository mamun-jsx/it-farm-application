import { Link } from "react-router-dom";

const CallTOAction = () => {
  return (
    <section className="bg-[#04622E] text-white my-10 py-10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
        {" "}
        <h1 className="text-xl md:text-4xl my-5 text-center font-semibold">
          READY TO
          <strong> GROW YOUR BUSINESS?</strong>
        </h1>
        <p className="md:text-center px-3 md:px-0 max-w-4xl mx-auto pb-4">
          If you’re looking for the best marketing agency that delivers real
          results — not just clicks and impressions — you’re in the right place.
          Contact us to work with a results-driven digital marketing agency.
        </p>
        <div className="flex gap-3 flex-col md:flex-row mt-4 mb-7 justify-center items-center ">
          <Link
            onClick={() => scrollTo(0, 0)}
            to="/contact-us"
            className="bg-black px-5 rounded hover:bg-gray-900 border-1 py-3 font-bold hover:cursor-pointer"
          >
            Get FREE PROPOSAL
          </Link>{" "}
          <button className="text-2xl">OR</button>
          <button
            onClick={() => (window.location.href = "tel:+8801540122046")}
            className="px-5 rounded border-1 py-3 font-bold hover:cursor-pointer"
          >
            Call : +8801540122046
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallTOAction;
