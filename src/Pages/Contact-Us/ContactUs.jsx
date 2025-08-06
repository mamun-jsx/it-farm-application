import ClientResultsSection from "../../components/contact-us/ClientResultsSection";
import ContactForm from "../../components/contact-us/ContactForm";
import MarqueSection from "../../components/Marque-Section/MarqueSection";
// import Testimonials from "../../components/contact-us/Testimonials";

const ContactUs = () => {
  return (
    <section className="">
      <ContactForm />
      <MarqueSection/>
      <ClientResultsSection />
      {/* <Testimonials /> */}
    </section>
  );
};

export default ContactUs;
