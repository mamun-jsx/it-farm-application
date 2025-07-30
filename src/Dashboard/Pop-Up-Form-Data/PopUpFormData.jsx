import React, { useEffect, useState } from "react";
import axiosInstance from "../../AxiosApi/axiosInstance";
import { toast } from "sonner";
import Swal from "sweetalert2";

const PopUpFormData = () => {
  const [formData, setFormData] = useState([]);

  // Fetch data from API
  const fetchPopUpFormData = async () => {
    try {
      const res = await axiosInstance.get("/api/read-short-data");
      setFormData(res.data);
    } catch (error) {
      console.error("Fetch error:", error.message);
      toast.error("Failed to load data");
    }
  };

  useEffect(() => {
    fetchPopUpFormData();
  }, []);

  // Handle delete action
  const handleDeleteFormData = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure you want to delete?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/api/delete-short-data/${id}`);
        await fetchPopUpFormData(); // Refresh after delete
        Swal.fire("Deleted!", "The item has been removed.", "success");
      } catch (error) {
        console.error("Delete failed:", error);
        Swal.fire("Failed!", "Something went wrong.", "error");
      }
    }
  };

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold mb-4">Submitted Popup Form Data</h2>
      <div className="space-y-4">
        {formData.length === 0 ? (
          <p>No data found.</p>
        ) : (
          formData.map((data) => (
            <div
              key={data._id}
              className="border p-3 rounded shadow flex justify-between items-center"
            >
              <div>
                <p>
                  <strong>Name:</strong> {data.name}
                </p>
                <p>
                  <strong>Email:</strong> {data.email}
                </p>
                <p>
                  {" "}
                  CreatedAt :
                  {new Date(data.createdAt).toLocaleString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <button
                onClick={() => handleDeleteFormData(data._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default PopUpFormData;
