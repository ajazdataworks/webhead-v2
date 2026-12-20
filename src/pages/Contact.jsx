import {
  ContactHero,
  ContactInfo,
  ContactForm,
  ContactCTA,
} from "../components/contact";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E3F1FF] via-[#F8FAFC] to-[#EEF2F7] pt-28 sm:pt-32 lg:pt-36">
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <ContactCTA />
    </div>
  );
};

export default Contact;