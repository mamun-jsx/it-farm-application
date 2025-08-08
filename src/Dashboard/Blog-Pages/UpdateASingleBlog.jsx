import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import axiosInstance from "../../AxiosApi/axiosInstance";

const UpdateASingleBlog = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    subHeading: "",
    shortDescription: "",
    longDescription: "",
    createdAt: "",
  });

  // Fetch blog by ID
  const fetchBlog = async () => {
    try {
      const res = await axiosInstance.get(`/api/read-blog/${id}`);
      setFormData(res.data);
    } catch (err) {
      toast.error("Failed to fetch blog");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { title, subHeading, shortDescription, longDescription } = formData;
      const res = await axiosInstance.put(`/api/update-blog/${id}`, {
        title,
        subHeading,
        shortDescription,
        longDescription,
      });

      if (res.data?.blog) {
        toast.success("Blog updated successfully");
        setFormData((prev) => ({
          ...prev,
          ...res.data.blog,
        }));
        // 🚫 Removed navigation to keep user on the same page
      } else {
        toast.error("Update failed: No blog returned");
      }
    } catch (err) {
      toast.error("Failed to update blog");
      console.error(err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Update Blog</h2>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="subHeading"
          value={formData.subHeading}
          onChange={handleChange}
          placeholder="Sub Heading"
          className="w-full border p-2 rounded"
        />

        <textarea
          name="shortDescription"
          value={formData.shortDescription}
          onChange={handleChange}
          placeholder="Short Description"
          rows="2"
          className="w-full border p-2 rounded"
        />

        <textarea
          name="longDescription"
          value={formData.longDescription}
          onChange={handleChange}
          placeholder="Long Description"
          rows="6"
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="createdAt"
          readOnly
          value={formData.createdAt}
          placeholder="Created At"
          className="w-full border p-2 rounded bg-gray-100 cursor-not-allowed"
        />

        <button
          type="submit"
          className="bg-primary cursor-pointer text-white px-4 py-2 rounded hover:bg-primary"
        >
          Update Blog
        </button>
      </form>
    </div>
  );
};

export default UpdateASingleBlog;
