// ! this page is for to read the data of client send to admin
import React, { useEffect, useState } from "react";
import jsPDF from "jspdf";
import Swal from "sweetalert2";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import axiosInstance from "../../AxiosApi/axiosInstance";

const ContactUsFdata = () => {
  const [data, setData] = useState(null);
  // ! Fetch function (can be reused to refetch after delete)
  const fetchClientRequests = async () => {
    try {
      const res = await axiosInstance.get("/api/read-client-request");
      setData(res.data); // set fetched data
    } catch (error) {
      console.error("Error fetching requests:", error);
      toast.error("Failed to load requests");
    }
  };

  console.log("data is here ---> ", data);
  useEffect(() => {
    fetchClientRequests(); // initial fetch on mount
  }, []);

  if (data === null) {
    return <LoadingScreen />;
  }

  /* ------------------ PDF EXPORT ------------------ */
  const handleExportPDF = () => {
    const doc = new jsPDF({ orientation: "p", unit: "pt", format: "a4" });

    const marginX = 40;
    const pageHeight = doc.internal.pageSize.getHeight();
    const maxWidth = doc.internal.pageSize.getWidth() - marginX * 2;
    let y = 40;

    data.forEach((item, i) => {
      // Header
      doc.setFontSize(14);
      doc.setTextColor(132, 204, 22); // lime
      doc.text(`${item.firstName} ${item.lastName}`, marginX, y);
      y += 20;

      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);

      const lines = [
        ["Email", item.email],
        ["Phone", item.phone],
        ["Company", item.company],
        ["Company Size", item.companySize],
        ["Website", item.website],
        ["Hear About", item.hearAbout],
        ["Services", item.services.join(", ")],
        ["Consent", item.consent ? "Yes" : "No"],
        ["Created", item.created],
        ["Description", item.businessDescription],
      ];

      const lineHeight = 14;

      lines.forEach(([label, value]) => {
        const text = `${label}: ${value || ""}`;
        const wrapped = doc.splitTextToSize(text, maxWidth);

        // Page break if needed
        if (y + wrapped.length * lineHeight > pageHeight - 40) {
          doc.addPage();
          y = 40;
        }

        wrapped.forEach((w) => {
          doc.text(w, marginX, y);
          y += lineHeight;
        });
      });

      // Space between records
      y += 10;

      // If next record header won't fit, new page
      if (i < data.length - 1 && y + 20 > pageHeight - 40) {
        doc.addPage();
        y = 40;
      }
    });

    doc.save("contact_data.pdf");
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure you want to delete?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/api/delete-request/${id}`);
        await fetchClientRequests(); //! Refetch to update UI
        Swal.fire("Deleted!", "The item has been removed.", "success");
      } catch (error) {
        console.error("Delete failed:", error);
        Swal.fire("Failed!", "Something went wrong.", "error");
      }
    }
  };

  return (
    <section className="p-4 max-w-7xl mx-auto">
      <p className="text-center my-5  text-gray-700">
        "This page shows all information submitted via the contact form by your
        clients." If you delete any data from here, the data will also removed
        from Database.
      </p>

      {/* Header + Export Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <h1 className="text-3xl font-bold text-[#04622E] text-center sm:text-left">
          Contact-Form Data.
        </h1>
        <button
          onClick={handleExportPDF}
          className="bg-[#04622E] text-white px-4 py-2 rounded hover:bg-lime-700 transition w-full sm:w-auto"
        >
          Download PDF
        </button>
      </div>

      {/* Grid Card Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.length > 0 ? (
          data.map((item) => (
            <div
              key={item._id}
              className="border border-[#04622E] p-5 rounded-lg shadow-md bg-white hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-[#04622E] mb-2">
                {item.firstName} {item.lastName}
              </h2>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Email:</span> {item.email}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Phone:</span> {item.phone}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Company:</span> {item.company}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Company Size:</span>{" "}
                {item.companySize}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Website:</span>{" "}
                <a
                  href={item.website}
                  className="text-[#04622E] underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.website}
                </a>
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Hear About:</span> {item.hearAbout}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-bold">Services:</span>{" "}
                {item.services.join(", ")}
              </p>
              <p className="text-sm text-gray-700 mt-2">
                <span className="font-bold">Description:</span>{" "}
                {item.businessDescription}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                <span className="font-bold">Consent:</span>{" "}
                {item.consent ? "Yes" : "No"}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                <span className="font-bold">Created:</span>{" "}
                {new Date(item.createdAt).toLocaleString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(item._id)}
                className="hover:cursor-pointer bg-red-500 text-white mt-4 px-3 py-2 w-full rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No data available.
          </p>
        )}
      </div>
    </section>
  );
};

export default ContactUsFdata;
