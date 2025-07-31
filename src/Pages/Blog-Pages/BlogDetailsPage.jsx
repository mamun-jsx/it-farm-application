import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../../AxiosApi/axiosInstance";
import Swal from "sweetalert2";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";

const BlogDetailsPage = () => {
  const { id } = useParams();
  const [blogData, setBlogData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axiosInstance.get(`/api/read-blog/${id}`);
        setBlogData(response.data);
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Blog Not Found",
          text: error?.response?.data?.message || "Something went wrong.",
          confirmButtonColor: "#04622E",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!blogData) {
    return (
      <div className="min-h-[300px] flex items-center justify-center text-red-500">
        Blog not found.
      </div>
    );
  }

  const { title, subHeading, shortDescription, longDescription, createdAt } =
    blogData;

  return (
    <section className="max-w-3xl mx-auto px-4 md:px-8 py-10">
      <h1 className="text-3xl md:text-4xl font-bold text-[#04622E] mb-3">
        {title}
      </h1>
      <h2 className="text-lg md:text-xl text-gray-700 italic mb-4">
        {subHeading}
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Published on {new Date(createdAt).toLocaleDateString()}
      </p>

      <p className="text-base md:text-lg font-medium text-gray-800 mb-4">
        {shortDescription}
      </p>

      <div className="text-base leading-relaxed text-gray-700 whitespace-pre-line">
        {longDescription}
      </div>
    </section>
  );
};

export default BlogDetailsPage;
