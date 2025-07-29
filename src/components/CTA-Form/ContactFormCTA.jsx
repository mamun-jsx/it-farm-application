import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { assets } from "../../assets/assets";
import axiosInstance from "../../AxiosApi/axiosInstance";
import { toast } from "sonner";

export default function ContactFormCTA() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const toggleForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    axiosInstance
      .post("/api/send-short-data", data) //send the data to backend
      .then((res) => {
        console.log("Server response", res.data);

        toast
          .success("Information Submitted Successfully", {
            position: "top-right",
            style: {
              background: "#07612F",
              color: "white",
            },
          })
          .catch((error) => {
            console.log("Form submission failed : ", error);
            toast.error("Failed to submit the form.", {
              position: "top-right",
            });
          });
      });
    setIsFormOpen(false);
    reset(); // Reset form after submission
  };

  return (
    <>
      {/* CTA Button - Bottom Right */}
      {!isFormOpen && (
        <Button
          onClick={toggleForm}
          className="fixed bottom-28 right-4 flex  items-center gap-3 bg-transparent hover:bg-transparent z-50"
        >
          <span className="bg-[#04622E] hover:bg-black text-white text-sm px-2 py-1 rounded-md rounded-br-none -mt-4 relative -mr-7">
            Get your free proposal!
          </span>
          <div className="w-16 h-16 rounded-full overflow-hidden">
            <img
              src={assets.Avatar}
              alt="Contact representative"
              className="w-full h-full object-cover"
            />
          </div>
        </Button>
      )}

      {/* Contact Form Modal */}
      {isFormOpen && (
        <div className="fixed bottom-4 right-4 w-96 bg-white rounded-lg shadow-2xl border z-40 overflow-hidden">
          <div className="bg-gradient-to-r from-[#04622E] to-green-700 p-4 text-white relative">
            <Button
              onClick={toggleForm}
              className="absolute top-2 right-2 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white"
              aria-label="Close form"
            >
              <X className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img
                  src={assets.Avatar}
                  alt="Contact representative"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg">Experience Real Results.</h3>
                <p className="text-sm opacity-90">
                  Partner with Thrive Internet Marketing Agency and scale your
                  business.
                </p>
              </div>
            </div>
          </div>

          {/* Form with React Hook Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
            <div>
              <Input
                className="text-black"
                type="text"
                placeholder="Full Name"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Input
                className="text-black"
                type="email"
                placeholder="Email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div>
              <Input
                className="text-black"
                type="tel"
                placeholder="What's App Number"
                {...register("phone")}
              />
            </div>

            <div>
              <Input
                className="text-black"
                type="url"
                placeholder="Website"
                {...register("website")}
              />
            </div>

            <div>
              <Textarea
                className="text-black"
                placeholder="Tell us about your business"
                rows={4}
                {...register("description", {
                  required: "Business description is required",
                  validate: (value) =>
                    value.trim().split(/\s+/).length >= 20 ||
                    "Please enter at least 20 words",
                })}
              />
              {errors.description && (
                <p className="text-red-500 text-sm">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div>
              <Input
                className="text-black"
                type="text"
                placeholder="How Did You Hear About Thrive?"
                {...register("source")}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/95 text-white font-bold py-3 rounded-full text-lg">
              GET STARTED {">>"}
            </Button>

            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">
                In a hurry? Call us at{" "}
                <a
                  href="tel:866-908-4748"
                  className="text-[#04622E] underline font-semibold"
                >
                  866-908-4748
                </a>
              </p>
              <p className="text-xs text-gray-500">
                By submitting your phone number, you agree to receiving texts
                from Thrive Ideas.
              </p>
            </div>
          </form>
        </div>
      )}

      {/* Backdrop */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/20 z-30" onClick={toggleForm} />
      )}
    </>
  );
}
