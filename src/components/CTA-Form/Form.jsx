import React, { useContext } from "react";
import { toast } from "sonner";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { InputContext } from "../../appContext/InputContext";
import axiosInstance from "../../AxiosApi/axiosInstance";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  company: z.string().min(1, "Company/Organization is required"),
  website: z.string().optional(),
  email: z
    .string()
    .email("Please enter a valid email address")
    .min(1, "Email is required"),
  phone: z.string().min(1, "Phone number is required"),
  companySize: z.string().optional(),
  hearAbout: z.string().optional(),
  services: z.array(z.string()).min(1, "Please select at least one service"),
  businessDescription: z.string().optional(),
  consent: z
    .boolean()
    .refine((val) => val === true, "You must consent to receive notifications"),
});

const services = [
  { id: "seo", label: "SEO" },
  { id: "social-media-ads", label: "Social Media Ads" },
  { id: "reputation-reviews", label: "Reputation / Reviews" },
  { id: "photography-video", label: "Photography / Video" },
  { id: "email-marketing", label: "Email Marketing" },
  { id: "ppc", label: "PPC" },
  { id: "cro", label: "CRO" },
  { id: "content-writing", label: "Content Writing" },
  { id: "amazon-marketing", label: "Amazon Marketing" },
  { id: "link-building", label: "Link Building" },
  { id: "ai-search-optimization", label: "AI Search Optimization" },
  { id: "web-design", label: "Web Design" },
  { id: "local-seo", label: "Local SEO" },
  { id: "social-media-organic", label: "Social Media Organic" },
  { id: "ada-compliance", label: "ADA Compliance" },
];

const companySizes = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "500+ employees",
];
const hearAboutOptions = [
  "Google Search",
  "Social Media",
  "Referral",
  "Advertisement",
  "Other",
];
export default function Form() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      services: [],
      consent: false,
    },
  });

  const selectedServices = watch("services") || [];
  // !form handler
  const onSubmit = (data) => {
    axiosInstance
      .post("/api/send-request", data) //send data to backend
      .then((res) => {
        console.log("Server response:", res.data);

        toast.success("Form submitted successfully!", {
          position: "top-right",
          style: {
            background: "#07612F",
            color: "white",
          },
        });
      })
      .catch((err) => {
        console.error("Form submission failed:", err);

        toast.error("Failed to submit the form.", {
          position: "top-right",
        });
      });
    console.log("Form submitted:", data);
  };

  const handleServiceChange = (serviceId, checked) => {
    const currentServices = selectedServices;
    if (checked) {
      setValue("services", [...currentServices, serviceId]);
    } else {
      setValue(
        "services",
        currentServices.filter((id) => id !== serviceId)
      );
    }
  };
  // ! context apis input data
  const { inputValue } = useContext(InputContext);

  return (
    <div>
      {" "}
      <div className="p-1 bg-white/20 rounded-4xl">
        <Card className="bg-white shadow-xl rounded-4xl border-none">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-[41px] font-black text-[#04622E] mb-2">
              Experience Real Results
            </CardTitle>
            <p className="text-sm text-gray-600">
              Partner with{" "}
              <span className="text-[#04622E] font-semibold">
                Thrive Internet Marketing Agency
              </span>{" "}
              and <span className="text-[#04622E] font-semibold">scale</span>{" "}
              your business.
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Input
                    {...register("firstName")}
                    placeholder="First Name*"
                    className="w-full"
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    {...register("lastName")}
                    placeholder="Last Name*"
                    className="w-full"
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Company and Website */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Input
                    {...register("company")}
                    placeholder="Company/Organization*"
                    className="w-full"
                  />
                  {errors.company && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.company.message}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    defaultValue={inputValue || ""}
                    {...register("website")}
                    placeholder="Website"
                    className="w-full"
                  />
                </div>
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="Email Address*"
                    className="w-full"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <div className="flex">
                    <Select defaultValue="+880">
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="+1">🇺🇸 +1</SelectItem>
                        <SelectItem value="+880">🇧🇩 +880</SelectItem>
                        <SelectItem value="+44">🇬🇧 +44</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      {...register("phone")}
                      placeholder="1912-345678"
                      className="flex-1 ml-2"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Company Size and Hear About */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Controller
                    name="companySize"
                    control={control}
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Company Size*" />
                        </SelectTrigger>
                        <SelectContent>
                          {companySizes.map((size) => (
                            <SelectItem key={size} value={size}>
                              {size}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
                <div>
                  <Controller
                    name="hearAbout"
                    control={control}
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="How did you hear about Thrive?" />
                        </SelectTrigger>
                        <SelectContent>
                          {hearAboutOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>

              {/* Services */}
              <div>
                <h3 className="font-semibold mb-3">Services*</h3>
                <div className="grid grid-cols-3 gap-3">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        className="border-black rounded-[2px] hover:cursor-pointer"
                        id={service.id}
                        checked={selectedServices.includes(service.id)}
                        onCheckedChange={(checked) =>
                          handleServiceChange(service.id, checked)
                        }
                      />
                      <label
                        htmlFor={service.id}
                        className="text-sm leading-none"
                      >
                        {service.label}
                      </label>
                    </div>
                  ))}
                </div>
                {errors.services && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.services.message}
                  </p>
                )}
              </div>

              {/* Business Description */}
              <div>
                <Textarea
                  {...register("businessDescription")}
                  placeholder="Tell us about your business"
                  className="min-h-[50px] resize-none"
                />
              </div>

              {/* Consent */}
              <div className="flex items-start space-x-2">
                <Controller
                  name="consent"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      className="border-black rounded-[2px] hover:cursor-pointer"
                      id="consent"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
                <label
                  htmlFor="consent"
                  className="text-xs text-gray-600 leading-relaxed"
                >
                  I consent to receive notifications and promotional messages
                </label>
              </div>
              {errors.consent && (
                <p className="text-red-500 text-xs">{errors.consent.message}</p>
              )}

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-[#04622E] hover:bg-black text-white font-bold py-3 text-lg"
              >
                SEND MY FREE PROPOSAL
              </Button>

              <div className="text-center text-xs text-gray-500 mt-4">
                In a hurry? Call{" "}
                <span className="text-[#04622E]">866-908-4748</span>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="text-xs text-white mt-4 leading-relaxed">
        By checking the box above, you consent to receive informational SMS and
        SMS-based appointment reminders from Thrive Ideas at the phone number
        provided. Msg & data rates may apply. Msg frequency varies. Unsubscribe
        at any time by replying STOP. Reply HELP for help.{" "}
        <a href="#" className="underline">
          Privacy Policy & Terms.
        </a>
        .
      </div>
    </div>
  );
}
