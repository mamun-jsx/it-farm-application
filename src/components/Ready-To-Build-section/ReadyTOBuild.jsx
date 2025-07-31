import { Mail, Globe, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Link } from "react-router-dom";

const ReadyToBuild = ({ title, description, subTitle }) => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" />

      {/* Enhanced gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/85 to-slate-900/90" />

      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {title}
          </h2>
          <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6 hover:bg-white/15 transition-all duration-300 group">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-500/20 rounded-full group-hover:bg-blue-500/30 transition-colors">
                <Mail className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-slate-300 text-sm font-medium mb-1">
                  Email Us
                </p>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@zakeritsolutions.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-blue-400 transition-colors font-medium text-sm break-all"
                >
                  info@zakeritsolutions.com
                </a>
              </div>
            </div>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6 hover:bg-white/15 transition-all duration-300 group">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-green-500/20 rounded-full group-hover:bg-green-500/30 transition-colors">
                <Globe className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex-1">
                <p className="text-slate-300 text-sm font-medium mb-1">
                  Visit Website
                </p>
                <a
                  href="https://www.zakeritsolutions.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-green-400 transition-colors font-medium text-sm"
                >
                  www.zakeritsolutions.com
                </a>
              </div>
            </div>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6 hover:bg-white/15 transition-all duration-300 group">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-purple-500/20 rounded-full group-hover:bg-purple-500/30 transition-colors">
                <MapPin className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex-1">
                <p className="text-slate-300 text-sm font-medium mb-1">
                  Location
                </p>
                <p className="text-white font-medium text-sm">
                  Bangladesh, serving globally
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Call to action */}
        <div className="text-center">
          <p className="text-lg md:text-xl text-slate-200 mb-8 font-medium">
            {subTitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to={"/contact-us"}>
              <Button
                size="lg"
                className="bg-primary text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-3 rounded-full font-semibold backdrop-blur-sm transition-all duration-300 bg-transparent"
            >
              View Our Work
            </Button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-10 right-10 w-16 h-16 border border-white/20 rounded-full animate-pulse" />
      </div>
    </section>
  );
}

export default ReadyToBuild
