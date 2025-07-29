import { useEffect } from "react";
import { useParams } from "react-router-dom";

const ServiceDetails = () => {
  const { id } = useParams();

  useEffect(() => {}, []);

  return (
    <section>
      <h2 className="text-center bg-green-600 text-2xl text-white">
        Service Details Page -- {id}
      </h2>
    </section>
  );
};

export default ServiceDetails;
