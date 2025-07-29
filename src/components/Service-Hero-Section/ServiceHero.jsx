import { assets } from "../../assets/assets";
import InputWithButton from "../Hero-Section/InputWithButton";

const ServiceHero = ({ headLine, subHeadLine }) => {
  return (
    <section
      className="relative w-full bg-cover bg-center bg-no-repeat py-10"
      style={{ backgroundImage: `url(${assets.serviceDynamic})` }}
    >
      <div className="">
        <h2 className="text-center text-3xl md:text-5xl  font-extrabold mt-5 mb-2">
          {headLine}
        </h2>
        <p className="text-center text-[#04622E] md:text-md font-semibold mt-3 md:mt-5">
          {subHeadLine}
        </p>
        {/* Website Links As Call to action */}
        <div className="flex justify-center items-center">
          <InputWithButton />
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
