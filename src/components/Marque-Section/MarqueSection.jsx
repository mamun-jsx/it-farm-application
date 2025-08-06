import { useEffect, useState } from "react";
import { marqueItem } from "../../assets/Marque/marqueInfo";
import LoadingScreen from "../Loading-Animation/LoadingScreen";
import { Link } from "react-router-dom";
import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@/components/ui/shadcn-io/marquee";
import Divider from "../Custom-Divider/Divider";

const MarqueSection = () => {
  const [marqueData, setMarqueData] = useState([]);

  useEffect(() => {
    setMarqueData(marqueItem);
  }, []);

  if (marqueData?.length === 0) {
    return <LoadingScreen />;
  }

  return (
    <section className="w-full my-16">
      <h2 className="text-center text-3xl md:text-5xl  font-bold mb-5  drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
        {" "}
        Our Popular <strong className="text-primary">Services</strong>
      </h2>
      <br />
      <Divider /> <br /> <br />
      <Marquee pauseOnHover className="gap-6">
        <MarqueeContent>
          {marqueData?.map((marque, idx) => (
            <MarqueeItem key={idx} className="mx-4">
              <Link
                onClick={() => scrollTo(0, 0)}
                className="flex items-center justify-center gap-3"
                to={marque.link}
              >
                <img
                  className="w-[90px] rounded-full hover:scale-105 transition-transform duration-200"
                  src={marque.img}
                  alt={marque.title || "Service"}
                />
              </Link>
            </MarqueeItem>
          ))}
        </MarqueeContent>
      </Marquee>
    </section>
  );
};

export default MarqueSection;
