import React from "react";
import { useForm } from "react-hook-form";
import axiosInstance from "../../AxiosApi/axiosInstance";
import Swal from "sweetalert2";

/**
 * Admin Blog Post Form > Key Notes
 * -------------------------------------------------
 * Fields:
 *  - title (required, >=18 chars)
 *  - subHeading (required)
 *  - shortDescription (required)
 *  - longDescription (required, >=60 chars)
 *
 * Validation handled with react-hook-form.
 * On submit: logs payload to console (API hook later).
 * Fully responsive via Tailwind utility classes.
 */
const PostBlog = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    mode: "onBlur", // validate when field loses focus (good beginner UX)
    defaultValues: {
      title: "",
      subHeading: "",
      shortDescription: "",
      longDescription: "",
    },
  });

  // live character counts (optional, helps meet min lengths)
  const titleValue = watch("title");
  const longDescValue = watch("longDescription");

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      title: data.title.trim(),
      subHeading: data.subHeading.trim(),
      shortDescription: data.shortDescription.trim(),
      longDescription: data.longDescription.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await axiosInstance.post("/api/post-blog", payload);

      // ✅ Success alert
      Swal.fire({
        icon: "success",
        title: "Blog Posted!",
        text:
          response.data.message || "Your blog has been successfully submitted.",
        confirmButtonColor: "#04622E",
      });

      reset(); // Clear form after success
    } catch (error) {
      // ❌ Error alert
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text:
          error?.response?.data?.message ||
          "Something went wrong. Please try again.",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <section className="w-full max-w-xl mx-auto p-4 md:p-6">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
        Post a Blog
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* TITLE */}
        <div>
          <label htmlFor="title" className="block font-semibold mb-1">
            Blog Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            placeholder="Enter a strong blog title (min 18 chars)"
            className={`w-full rounded-md border px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#04622E] focus:border-[#04622E] ${
              errors.title ? "border-red-500" : "border-gray-300"
            }`}
            {...register("title", {
              required: "Title is required.",
              minLength: {
                value: 18,
                message: "Title must be at least 18 characters.",
              },
            })}
          />
          <div className="mt-1 flex justify-between text-xs text-gray-500">
            <span>{titleValue?.length || 0} / 18</span>
            {errors.title && (
              <span className="text-red-500">{errors.title.message}</span>
            )}
          </div>
        </div>

        {/* SUB HEADING */}
        <div>
          <label htmlFor="subHeading" className="block font-semibold mb-1">
            Sub Heading <span className="text-red-500">*</span>
          </label>
          <input
            id="subHeading"
            type="text"
            placeholder="Short supportive sub heading"
            className={`w-full rounded-md border px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#04622E] focus:border-[#04622E] ${
              errors.subHeading ? "border-red-500" : "border-gray-300"
            }`}
            {...register("subHeading", {
              required: "Sub heading is required.",
            })}
          />
          {errors.subHeading && (
            <p className="mt-1 text-xs text-red-500">
              {errors.subHeading.message}
            </p>
          )}
        </div>

        {/* SHORT DESCRIPTION */}
        <div>
          <label
            htmlFor="shortDescription"
            className="block font-semibold mb-1"
          >
            Short Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="shortDescription"
            rows={3}
            placeholder="A quick summary (this appears in cards, previews, SEO meta)"
            className={`w-full rounded-md border px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#04622E] focus:border-[#04622E] resize-y ${
              errors.shortDescription ? "border-red-500" : "border-gray-300"
            }`}
            {...register("shortDescription", {
              required: "Short description is required.",
            })}
          />
          {errors.shortDescription && (
            <p className="mt-1 text-xs text-red-500">
              {errors.shortDescription.message}
            </p>
          )}
        </div>

        {/* LONG DESCRIPTION */}
        <div>
          <label htmlFor="longDescription" className="block font-semibold mb-1">
            Long Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="longDescription"
            rows={8}
            placeholder="Full blog content (min 60 chars). Add paragraphs, details, examples."
            className={`w-full rounded-md border px-3 py-2 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#04622E] focus:border-[#04622E] resize-y ${
              errors.longDescription ? "border-red-500" : "border-gray-300"
            }`}
            {...register("longDescription", {
              required: "Long description is required.",
              minLength: {
                value: 60,
                message: "Long description must be at least 60 characters.",
              },
            })}
          />
          <div className="mt-1 flex justify-between text-xs text-gray-500">
            <span>{longDescValue?.length || 0} / 60</span>
            {errors.longDescription && (
              <span className="text-red-500">
                {errors.longDescription.message}
              </span>
            )}
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full md:w-auto px-6 py-3 rounded-md bg-[#04622E] text-white font-semibold hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? "Posting..." : "Post Blog"}
          </button>
        </div>

        {/* SUCCESS MESSAGE */}
        {isSubmitSuccessful && (
          <p className="text-center text-sm text-[#04622E]">
            Blog data submitted!
          </p>
        )}
      </form>
    </section>
  );
};

export default PostBlog;
