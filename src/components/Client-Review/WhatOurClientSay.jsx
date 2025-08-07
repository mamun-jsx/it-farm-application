import React, { useEffect, useState } from "react";
import { clientSay } from "../../assets/All-Json-Apis/Client-Card-Apis/clientApi";

const WhatOurClientSay = () => {
  const [clientData, setClientData] = useState([]);

  useEffect(() => {
    setClientData(clientSay);
  }, []);

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 mt-12">
      <h2 className="text-[20px] text-left font-extrabold  md:text-5xl md:font-semibold md:text-center my-4">
        What Our <strong className="text-primary">Client Are Saying</strong>
      </h2>
      <p className="lg:text-center p-1 md:p-2 md:text-center text-left">
        Don’t just take our word for it. Hear from our clients how our
        full-service marketing <br /> agency has helped them achieve their
        growth goals.
      </p>

      <main className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        {clientData.map((client) => (
          <article
            key={client.id}
            className="p-6 bg-gray-50 rounded-lg shadow-md text-center flex flex-col h-full "
          >
            <img
              src={client.image}
              alt={client.name}
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">{client.headLine}</h3>
            <p className="text-gray-600 italic md:text-center text-left text-sm leading-relaxed mb-4">
              {client.description}
            </p>
            <div className="mt-auto">
              <p className="font-medium">{client.name}</p>
              <p className="text-sm text-gray-500">{client.passion}</p>
            </div>
          </article>
        ))}
      </main>
    </section>
  );
};

export default WhatOurClientSay;
