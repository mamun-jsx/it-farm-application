import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
const ServiceCard = ({ item, basePath = "web-development" }) => {
  const { id, title, headline, shortDescription } = item || {};

  const linkTo = `/${basePath}/${id}`;
  return (
    <div className="border p-3">
      <span className="flex gap-2 items-center">
        <img src={assets.reactIcon} alt="" />
        <h2 className="my-4 text-2xl text-[#04622E]">{title}</h2>
      </span>
      <h6 className="font-semibold">{headline}</h6>
      <p className="my-4">{shortDescription}</p>
      <Link
        onClick={() => scrollTo(0, 0)}
        className="text-[#04622E] underline"
        to={`${linkTo}`}
      >
        Click {id}
      </Link>
    </div>
  );
};

export default ServiceCard;
