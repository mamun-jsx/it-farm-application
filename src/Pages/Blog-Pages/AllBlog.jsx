import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import BlogCard from "../../components/Blog-Card-section/BlogCard";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import useAllBlogs from "../../hooks/useAllBlogs";

const AllBlog = () => {
  const { blogs } = useAllBlogs();

  return (
    <section>
      <ServiceHero
        headLine="All Blogs Are Here"
        subHeadLine="Provide your website URL and get proposal today."
      />

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
        {blogs.map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </main>
      <EmailCollect />
    </section>
  );
};

export default AllBlog;
