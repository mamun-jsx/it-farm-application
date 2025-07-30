import React from "react";
import { useNavigate } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const { _id, title, subHeading, shortDescription } = blog;

  const navigate = useNavigate();
  // ! trigger blog id to switch route and find the id
  const handleBlogBtn = (id) => {
    if (id) {
      navigate(`/blog-details/${id}`);
    }
  };
  

  return (
    <article className="border border-[#04622E] rounded-lg shadow-md p-6 bg-white hover:shadow-lg transition hover:-translate-y-1 flex flex-col justify-between h-full">
      <div>
        <h2 className="text-xl font-bold text-[#04622E] mb-2 line-clamp-2">
          {title}
        </h2>
        <h3 className="text-md font-medium text-gray-700 mb-3 line-clamp-2">
          {subHeading}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {shortDescription}
        </p>
      </div>
      <button
        onClick={() => {
          handleBlogBtn(_id);
          scrollTo(0, 0);
        }}
        className="bg-[#04622E] hover:cursor-pointer text-white px-4 py-2 rounded hover:bg-black transition mt-auto"
      >
        Read More
      </button>
    </article>
  );
};

export default BlogCard;
