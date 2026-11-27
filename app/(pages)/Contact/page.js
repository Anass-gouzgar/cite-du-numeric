import Banner from "@/modules/ContactUs/Banner";
import ContactForm from "@/modules/ContactUs/ContactForm";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main className="w-full flex flex-col items-center">
      <Banner />
      <ContactForm />
    </main>
  );
}
