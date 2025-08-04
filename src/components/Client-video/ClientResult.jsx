import React from "react";
import { assets } from "../../assets/assets";
import Divider from "../Custom-Divider/Divider";
// import { Button } from "../ui/button";

const ClientResult = () => {
  return (
    <section className="my-5 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 mt-10">
      <h2 className="capitalize text-center font-bold text-3xl md:text-5xl">
        Our Clients <strong className="text-[#04622E]">get results</strong>{" "}
      </h2>
      <br />
      {/* divider */}
      <Divider />
      {/* divider ends */}
      {/* bottom area */}
      <main className="">
        <div className="">
          <br />
          <p>
            Zaker-It-Solution Internet Marketing Agency is an industry-leading
            digital marketing service provider that delivers performance-driven
            marketing strategies. We have generated{" "}
            <strong>+2.4M conversions for SEO clients</strong> and over{" "}
            <strong> $14.6 million in revenue for eCommerce businesses</strong>
            (as of 2021).
          </p>
          <br />
          <p>
            From startups to enterprises, we are the marketing agency businesses
            trust to take care of their digital presence.
          </p>
        </div>
        {/* video area */}
        <br />
        <div className="lg:flex gap-4 ">
          {/* left column */}
          <div className="LEFT-SIDE border border-gray-400 mb-5 md:mb-0">
            <img src={assets.clientVideo} alt="" />
            <h2 className="text-center font-bold bg-[#04622E] text-white py-2">
              "The results speaks for themselves"
            </h2>
            {/* bottom content */}

            <div className="flex items-center text-center justify-around my-4">
              <div className="">
                <p className="text-green-700 font-extrabold md:text-6xl text-3xl">
                  +664%
                </p>
                <p>Organic Traffic</p>
              </div>
              <div className="h-20 w-1 bg-gray-500"></div>
              <div>
                <p className="text-green-700 font-extrabold md:text-6xl text-3xl">
                  +360%
                </p>
                <p>Online Leads</p>
              </div>
            </div>
            <p className="px-1 md:p-3">
              Our digital marketing company used SEO & PPC to increase the
              overall traffic to the new Farah website by 664%. These online
              marketing solutions, along with the new CRO-focused website,
              boosted the client’s online leads by over +360%.
            </p>
          </div>
          {/* right column */}
          <div className="RIGHT-SIDE LEFT-SIDE border border-gray-400 mb-5 md:mb-0">
            <img src={assets.clientVideo} alt="" />
            <h2 className="text-center font-bold bg-[#04622E] text-white py-2">
              "The results speaks for themselves"
            </h2>
            {/* bottom content */}
            <div className="flex items-center text-center  justify-around my-4">
              <div className="">
                <p className="text-green-700 font-extrabold md:text-6xl text-3xl">
                  +664%
                </p>
                <p>Organic Traffic</p>
              </div>
              <div className="h-20 w-1 bg-gray-500"></div>
              <div>
                <p className="text-green-700 font-extrabold md:text-6xl text-3xl">
                  +360%
                </p>
                <p>Online Leads</p>
              </div>
            </div>
            <p className="px-1 md:p-3">
              Our digital marketing company used SEO & PPC to increase the
              overall traffic to the new Farah website by 664%. These online
              marketing solutions, along with the new CRO-focused website,
              boosted the client’s online leads by over +360%.
            </p>
          </div>
        </div>
        <div className="flex justify-center mt-8 text-lg md:text-xl">
          {/* <button className="cursor-pointer bg-[#04622E] text-white font-bold rounded-full px-5 py-3 hover:bg-black hover:border-2 hover:border-transparent hover:text-white transition- duration-300">
            WORK WITH A TRUSTED MARKETING AGENCY
          </button> */}
        </div>
      </main>
    </section>
  );
};

export default ClientResult;
