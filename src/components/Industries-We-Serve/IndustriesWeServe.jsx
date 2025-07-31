import React from "react";

const IndustriesWeServe = ({ items }) => {
  return (
    <section className="my-10">
      <h2 className="text-center my-2 text-3xl font-bold">
        Industries We Serve
      </h2>
      <ul className="text-center">
        {items?.map((item, i) => (
          <p key={i}> {item}</p>
        ))}
      </ul>
    </section>
  );
};

export default IndustriesWeServe;
