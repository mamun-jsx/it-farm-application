import React, { useEffect, useState } from "react";
import axiosInstance from "../../AxiosApi/axiosInstance";
import { toast } from "sonner";
import Swal from "sweetalert2";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const PopUpFormData = () => {
  const [formData, setFormData] = useState([]);

  // download PDF
  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Popup Form Submissions", 14, 20);

    const tableColumn = ["#", "Name", "Email", "Created At"];
    const tableRows = formData.map((entry, index) => [
      index + 1,
      entry.name,
      entry.email,
      new Date(entry.createdAt).toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 30,
    });

    doc.save("popup-form-data.pdf");
  };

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
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">
          Total Item - <span>{formData?.length}</span>{" "}
        </h2>
        <button
          onClick={handleDownloadPdf}
          className=" text-white px-3 py-1 rounded cursor-pointer hover:bg-black bg-primary"
        >
          Download PDF
        </button>
      </div>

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
                <p className="my-1">
                  {" "}
                  <strong>Description</strong> {data?.description}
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
                className="bg-red-500 text-white px-3 py-1 cursor-pointer rounded hover:bg-red-600"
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
