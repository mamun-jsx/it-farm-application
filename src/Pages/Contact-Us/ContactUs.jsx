import ClientResultsSection from "../../components/contact-us/ClientResultsSection";
import ContactForm from "../../components/contact-us/ContactForm";
import ThriveHeader from "../../components/contact-us/Header";
import Testimonials from "../../components/contact-us/Testimonials";

const ContactUs = () => {
  return (
    <section className="">
        <ContactForm />
        <ClientResultsSection />
        <Testimonials />
        <ThriveHeader />
    </section>
  );
};

export default ContactUs;
