import Divider from "../Custom-Divider/Divider";
import { Link } from "react-router-dom";
import BlogCard from "../Blog-Card-section/BlogCard";
import useAllBlogs from "../../hooks/useAllBlogs";

export default function BlogSection() {
  const { blogs } = useAllBlogs();

  return (
    <main className="my-16">
      <h2 className="text-center  text-[26px] md:text-5xl  my-7 font-semibold">
        All Latest <strong className="text-primary">Blogs Published</strong>
      </h2>
      <span className="text-center text-primary flex items-center justify-center font-semibold underline">
        <Link
          className="px-10 py-2 rounded shadow animate-bounce bg-primary hover:bg-black text-white"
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
        {blogs.slice(0, 4).map((blog) => (
          <BlogCard blog={blog} key={blog._id} />
        ))}
      </div>
    </main>
  );
}
