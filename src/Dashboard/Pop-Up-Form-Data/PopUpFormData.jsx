import React, { useEffect, useState } from "react";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import axiosInstance from "../../AxiosApi/axiosInstance";
import { toast } from "sonner";
import Swal from "sweetalert2";

const PopUpFormData = () => {
  const [formData, setFormData] = useState(null);

  // ! Fetch function (can be reused to refetch after delete)
  const fetchPopUpFormData = async () => {
    try {
      const res = await axiosInstance.get("/api/send-short-data ");
      setFormData(res.data);
    } catch (error) {
      console.log(error.message);
      toast.error("Failed to load data");
    }
  };
  // load all data
  useEffect(() => {
    fetchPopUpFormData();
  }, []);

  const handleDeleteFormData = async (id) => {
    console.log(id);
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
        await fetchPopUpFormData(); //! Refetch to update UI
        Swal.fire("Deleted!", "The item has been removed.", "success");
      } catch (error) {
        console.error("Delete failed:", error);
        Swal.fire("Failed!", "Something went wrong.", "error");
      }
    }
  };
  if (formData === null) {
    return <LoadingScreen />;
  }
  return (
    <section>
      <div>
        {formData?.map((data) => (
          <ul>
            <li onClick={() => handleDeleteFormData(data?._id)} key={data?._id}>
              {data}
            </li>
          </ul>
        ))}
      </div>
    </section>
  );
};

export default PopUpFormData;
