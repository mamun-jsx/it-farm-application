import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import InputWithButton from "./InputWithButton";

export default function HomeHero() {
  const [heroImage, setHeroImage] = useState();
  // import all hero images
  const heroImages = [
    assets.heroImg1,
    assets.heroImg2,
    assets.heroImg3,
    assets.heroImg4,
  ];
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * heroImages.length);
    setHeroImage(heroImages[randomIndex]);
  }, []);

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 md:flex gap-3 my-10">
      {/* left column */}
      <div className="left">
        <h2 className="text-4 md:text-3xl font-bold   md:text-left text-center  ">
          Digital Marketing Agency driven by
        </h2>
        <h1 className="text-[#04622E] md:font-extrabold text-4xl md:text-left md:text-[80px] my-4  space-y-3 font-bold text-center">
          RELATIONSHIPS <br /> <span className="text-black">&</span> RESULTS
        </h1>
        <br />
        <InputWithButton />

        <br />
        <img className="mb-4 md:mb-0" src={assets.companyImage} alt="" />
      </div>
      {/* right column */}
      <div className="right">
        <img src={heroImage} alt="" />
      </div>
    </section>
  );
}
