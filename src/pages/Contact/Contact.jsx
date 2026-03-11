import { useEffect } from "react";
import "./contact.css";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
export default function Contact() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    const inputs = document.querySelectorAll("input, textarea");

    inputs.forEach((el) => {
      el.addEventListener("focus", () => {
        const icon = el.parentElement.querySelector("i");
        if (icon) icon.style.color = "#6366f1";
      });

      el.addEventListener("blur", () => {
        const icon = el.parentElement.querySelector("i");
        if (icon) icon.style.color = "#6b7280";
      });
    });
  }, []);

  return (
    <div>
      <Navbar />
      <div className="">
        <section className="bg-slate-950  flex items-center justify-center p-4 md:p-8 ">
          <section className="w-full max-w-2xl glass rounded-2xl p-8 md:p-12 shadow-glow reveal">
            <div className="mb-10 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[var(--btn)]">
                Contact Us
              </h2>
              <p className="text-gray-400">We'd love to hear from you!</p>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Your Name
                  </label>

                  <div className="relative">
                    <input
                      type="text"
                      className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:border-primary-500 transition-all"
                      placeholder="John Doe"
                    />

                    <i className="fa-regular fa-user absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Email Address
                  </label>

                  <div className="relative">
                    <input
                      type="email"
                      className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:border-primary-500 transition-all"
                      placeholder="johndoe@example.com"
                    />

                    <i className="fa-regular fa-envelope absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Subject
                </label>

                <div className="relative">
                  <input
                    type="text"
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:border-primary-500 transition-all"
                    placeholder="How can we help?"
                  />

                  <i className="fa-regular fa-comment-dots absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"></i>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Message
                </label>

                <textarea
                  className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:border-primary-500 transition-all h-32 resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button className="w-full btn-premium bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Send Message
                <i className="fa-regular fa-paper-plane ml-2"></i>
              </button>
            </form>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="glass p-6 rounded-xl hover:bg-gray-900/20 transition-all">
                <i className="fa-solid fa-phone text-3xl mb-4 text-primary-500"></i>
                <h4 className="font-semibold mb-2">Call Us</h4>
                <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>
              </div>

              <div className="glass p-6 rounded-xl hover:bg-gray-900/20 transition-all">
                <i className="fa-solid fa-envelope text-3xl mb-4 text-secondary-500"></i>
                <h4 className="font-semibold mb-2">Email Us</h4>
                <p className="text-gray-400 text-sm">support@company.com</p>
              </div>

              <div className="glass p-6 rounded-xl hover:bg-gray-900/20 transition-all">
                <i className="fa-solid fa-location-dot text-3xl mb-4 text-accent-500"></i>
                <h4 className="font-semibold mb-2">Visit Us</h4>
                <p className="text-gray-400 text-sm">New York, USA</p>
              </div>
            </div>
          </section>
        </section>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2435.5512130491884!2d4.896168299999999!3d52.378557199999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c609c818b83e23%3A0x775da19c4da6aa8b!2sPrins%20Hendrikkade%2021%2C%201012%20TL%20Amsterdam%2C%20Netherlands!5e0!3m2!1sen!2seg!4v1773178262197!5m2!1sen!2seg"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowfullscreen
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
      <Footer />
    </div>
  );
}
