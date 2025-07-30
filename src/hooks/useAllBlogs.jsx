import { useState, useEffect } from "react";
import axiosInstance from "../AxiosApi/axiosInstance";

const useAllBlogs = () => {
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    try {
      const response = await axiosInstance.get("/api/read-blogs");
      setBlogs(response.data);
    } catch (error) {
      console.error("Error fetching blogs:", error.message);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return { blogs };
};

export default useAllBlogs;
