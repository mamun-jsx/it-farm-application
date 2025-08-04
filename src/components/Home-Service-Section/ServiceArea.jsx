import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { all_service } from "../../assets/All-Json-Apis/Services-Apis/All_Service_Api_Category";
const ServiceArea = () => {
  const [serviceData, setServiceData] = useState([]);
  useEffect(() => {
    setServiceData(all_service);
  }, []);
  const navigate = useNavigate();
  return (
    <section className="my-24 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
      <h2 className="text-3xl md:text-5xl font-semibold text-center my-4">
        Our Digital Service Expertise
      </h2>
      <p className="md:text-center max-w-4xl mx-auto  p-1 md:p-2">
        Zaker It Solution offers data-driven digital marketing solutions that
        get you results that matter. From small startups to enterprise-level
        brands, our B2C and B2B internet marketing agency brings the tools,
        technology and talent needed to deliver real business growth.
      </p>

      <main className="w-full my-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {serviceData.map((service) => (
          <div
            onClick={() => {
              navigate(`/${service.id}`);
              scrollTo(0, 0);
            }}
            key={service.id}
            className="p-6 hover:cursor-pointer bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col"
          >
            {/* Title as clickable link */}
            <Link
              to={`/${service.id}`}
              className="text-xl  font-semibold text-[#04622E] hover:underline mb-2"
            >
              {service.name}
            </Link>
            <h3 className="text-gray-700 font-medium mb-3">
              {service.subTitle}
            </h3>
            <p className="text-gray-600 text-sm flex-grow">
              {service.description}{" "}
              <span className="text-[#04622E] underline">Learn more</span>
            </p>
          </div>
        ))}
      </main>
    </section>
  );
};

export default ServiceArea;
