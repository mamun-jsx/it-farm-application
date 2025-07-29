import { useEffect, useState } from "react";
import Divider from "../Custom-Divider/Divider";
import { Link } from "react-router-dom";
import BlogCard from "../Blog-Card-section/BlogCard";
import { all_blogs } from "../../assets/Blogs/blogs";

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    setBlogs(all_blogs?.slice(0, 4) || []);
  }, []);
  return (
    <main className="my-14">
      <h2 className="text-center text-3xl my-5 font-semibold">
        All Latest Blogs Published
      </h2>
      <span className="text-center text-[#04622E] flex items-center justify-center font-semibold underline">
        <Link
          className="px-10 py-2 rounded shadow animate-bounce bg-[#04622E] hover:bg-black text-white"
          onClick={() => scrollTo(0, 0)}
          to="/all-blogs"
        >
          All Blogs
        </Link>
      </span>
      <br />
      <Divider />
      <br />
      {/* blogs cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
        {blogs.map((blog) => (
          <BlogCard blog={blog} key={blog.id} />
        ))}
      </div>
    </main>
  );
}
