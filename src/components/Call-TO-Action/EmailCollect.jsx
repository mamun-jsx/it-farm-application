import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import axiosInstance from "../../AxiosApi/axiosInstance";
import { assets } from "../../assets/assets";

const EmailCollect = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || email.trim() === "") {
      toast.warning("Email is required!", {
        description: "Please enter your email before submitting.",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await axiosInstance.post("/api/send-email", { email });
      console.log("Collected Email:", email);
      console.log("Response:", response.data);

      toast.success("Email Sent!", {
        description: "Your email was successfully sent. Thank you!",
      });

      setEmail(""); // Clear the form
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to Send", {
        description: "Something went wrong while sending the email.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      className="relative py-20 px-4 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${assets.CTABG})`, // Replace with the actual key name
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 -left-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 right-1/4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-flex items-center animate-pulse justify-center w-16 h-16 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
            <Mail className="w-8 h-8 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
            Stay Connected
          </h2>
          <p className="text-lg  md:text-center text-left text-white leading-relaxed max-w-lg mx-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Join our community and be the first to know about our latest
            updates, exclusive offers, and industry insights.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1">
              <Input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 px-4 bg-white/95 backdrop-blur-sm border-0 text-gray-900 placeholder:text-gray-500 focus:bg-white focus:ring-2 focus:ring-white/50 transition-all duration-200"
                disabled={isLoading}
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="h-12 px-8 bg-white text-primary hover:bg-gray-100 hover:text-primary font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Subscribe
                </div>
              )}
            </Button>
          </div>

          <p className="text-sm text-white mt-6  drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </form>
      </div>
    </section>
  );
};

export default EmailCollect;
