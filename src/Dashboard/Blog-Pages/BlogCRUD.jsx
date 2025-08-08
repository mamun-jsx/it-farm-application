import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../AxiosApi/axiosInstance";
import Swal from "sweetalert2";

const BlogCRUD = () => {
  const [allBlogs, setAllBlogs] = useState([]);
  const navigate = useNavigate();

  const fetchAllBlogsForAdmin = async () => {
    try {
      const response = await axiosInstance.get("/api/read-blogs");
      setAllBlogs(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this blog?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        await axiosInstance.delete(`/api/read-blog/${id}`);
        Swal.fire("Deleted!", "The blog has been deleted.", "success");

        // ✅ Update local state
        setAllBlogs((prevBlogs) => prevBlogs.filter((blog) => blog._id !== id));
      } catch (error) {
        Swal.fire("Error", "Failed to delete blog.", "error");
      }
    }
  };

  const handleUpdate = (id) => {
    navigate(`/dashboard/admin/blog-update/${id}`);
  };

  useEffect(() => {
    fetchAllBlogsForAdmin();
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-center text-2xl font-semibold text-white bg-[#04622E] py-3 rounded mb-6">
       You can delete or update blogs
      </h2>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {allBlogs.map((blog) => {
          const {
            _id,
            title,
            subHeading,
            shortDescription,
            longDescription,
            createdAt,
          } = blog;

          return (
            <div
              key={_id}
              className="border rounded-lg p-4 shadow-sm space-y-3 bg-white"
            >
              <h3 className="text-xl font-bold text-[#04622E]">{title}</h3>
              <h4 className="italic text-gray-600">{subHeading}</h4>
              <p className="text-sm text-gray-700 font-medium">
                {shortDescription}
              </p>
              <p className="text-sm text-gray-600">
                {longDescription?.slice(0, 100)}...
              </p>
              <p className="text-xs text-gray-400">
                Posted on: {new Date(createdAt).toLocaleDateString()}
              </p>

              <div className="flex gap-3 pt-3">
                <button
                  onClick={() => handleDelete(_id)}
                  className="px-4 py-2 bg-red-600 text-white cursor-pointer rounded hover:bg-red-700"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleUpdate(_id)}
                  className="px-4 py-2 bg-primary cursor-pointer text-white rounded hover:bg-black"
                >
                  Update
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BlogCRUD;
