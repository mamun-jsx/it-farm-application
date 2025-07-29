import React, { useEffect, useState } from "react";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import BlogCard from "../../components/Blog-Card-section/BlogCard";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import { all_blogs } from "../../assets/Blogs/blogs";

const AllBlog = () => {
  const [blogs, setBlogs] = useState(null);

  useEffect(() => {
    setBlogs(all_blogs);
  }, []);

  if (blogs === null) return <LoadingScreen />;

  return (
    <section>
      <ServiceHero
        headLine="All Blogs Are Here"
        subHeadLine="Provide your website URL and get proposal today."
      />

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </main>
      <EmailCollect />
    </section>
  );
};

export default AllBlog;
