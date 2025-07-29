import React, { useState } from "react";
import { assets } from "../../assets/assets";
import axiosInstance from "../../AxiosApi/axiosInstance";
import Swal from "sweetalert2";

const EmailCollect = () => {
  const [email, setEmail] = useState("");

  // form event handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || email.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Email is required!",
        text: "Please enter your email before submitting.",
      });
      return;
    }

    axiosInstance
      .post("/api/send-email", { email }) //!pass email in request body (email as form data)
      .then((res) => {
        console.log("Collected Email:", email);
        console.log("Response:", res.data);

        Swal.fire({
          icon: "success",
          title: "Email Sent!",
          text: "Your email was successfully sent. Thank you!",
          confirmButtonColor: "#07612F",
        });
      })
      .catch((err) => {
        console.error("Error:", err);

        Swal.fire({
          icon: "error",
          title: "Failed to Send",
          text: "Something went wrong while sending the email.",
        });
      });
  };

  return (
    <section
      className="relative mt-10 w-full bg-cover bg-center bg-no-repeat flex items-center justify-center py-16 px-4"
      style={{
        backgroundImage: `url(${assets.emailBGimage})`,
      }}
    >
      {/* Green Overlay */}
      <div className="absolute inset-0  bg-[#04622e4f]"></div>

      {/* Content */}
      <div className="relative w-full max-w-lg text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 capitalize">
          Get in Touch with Us
        </h2>
        <p className="mb-6 text-white/90 text-sm md:text-base">
          Stay updated with our latest news and offers. Enter your email and
          join our community.
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full md:w-auto flex-1 px-4 py-3 rounded-md text-white placeholder-white bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-gray-100 text-green-800 font-semibold rounded-md hover:cursor-pointer hover:bg-black hover:text-white transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default EmailCollect;
