import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Ontario Bulk",
  description:
    "Get in touch with Ontario Bulk for bulk transport quotes, service inquiries, or partnership opportunities. Available 24/7 for your logistics needs.",
};

const contactInfo = [
  {
    title: "Phone",
    content: "(905) 555-1234",
    link: "tel:+19055551234",
    subtext: "24/7 Dispatch Available",
  },
  {
    title: "Email",
    content: "info@ontariobulk.com",
    link: "mailto:info@ontariobulk.com",
    subtext: "Response within 24 hours",
  },
  {
    title: "Address",
    content: "2 County Ct Blvd #400",
    link: "https://maps.google.com",
    subtext: "Brampton, ON L6W 3X7",
  },
  {
    title: "Hours",
    content: "Mon - Fri: 7am - 6pm",
    link: null,
    subtext: "24/7 Emergency Service",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center bg-black">
        <div className="absolute inset-0 noise pointer-events-none" />
        <div className="container relative pt-32 pb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-red-600" />
              <span className="text-sm font-medium uppercase tracking-widest text-red-500">
                Contact Us
              </span>
            </div>
            <h1 className="heading-display text-white mb-6">
              Let&apos;s Move Forward Together
            </h1>
            <p className="text-xl text-gray-300">
              Whether you need a quote, have questions about our services, or
              want to discuss a partnership, we&apos;re here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative -mt-8 z-10">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="bg-white p-6 shadow-lg shadow-black/5 border border-gray-100"
              >
                <h3 className="font-medium text-black mb-1">
                  {info.title}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-lg text-red-600 hover:text-red-700 transition-colors"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-lg text-black">{info.content}</p>
                )}
                <p className="text-sm text-gray-500 mt-1">{info.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <h2 className="heading-section text-black mb-4">
                Get In Touch
              </h2>
              <p className="text-large text-gray-500 mb-8">
                Fill out the form below and our team will get back to you within
                24 hours with a customized quote for your transport needs.
              </p>
              <ContactForm />
            </div>

            {/* Map & Additional Info */}
            <div>
              {/* Map */}
              <div className="aspect-square lg:aspect-[4/3] overflow-hidden bg-gray-100 mb-8">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.4424898815!2d-79.7591!3d43.6902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDQxJzI0LjciTiA3OcKwNDUnMzIuOCJX!5e0!3m2!1sen!2sca!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ontario Bulk Location"
                />
              </div>

              {/* Quick Links - No emojis */}
              <div className="bg-white p-8 shadow-lg shadow-black/5 border border-gray-100">
                <h3 className="font-medium text-black mb-6">
                  Quick Links
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <a
                    href="/services"
                    className="block p-4 bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
                  >
                    <div className="font-medium text-black">Services</div>
                    <div className="text-sm text-gray-500">
                      Explore our solutions
                    </div>
                  </a>
                  <a
                    href="/about"
                    className="block p-4 bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
                  >
                    <div className="font-medium text-black">About Us</div>
                    <div className="text-sm text-gray-500">
                      Learn our story
                    </div>
                  </a>
                  <a
                    href="/industries"
                    className="block p-4 bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
                  >
                    <div className="font-medium text-black">Industries</div>
                    <div className="text-sm text-gray-500">
                      Sectors we serve
                    </div>
                  </a>
                  <a
                    href="/careers"
                    className="block p-4 bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
                  >
                    <div className="font-medium text-black">Careers</div>
                    <div className="text-sm text-gray-500">Join our team</div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
