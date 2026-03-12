import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Navbar({ dark, setDark }) {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const logoRef = useRef(null);
  const logoRef2 = useRef(null);
  const navRef = useRef(null);
  // Toggle HTML dark class for Tailwind
  useRef(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Toggle HTML dark class
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  // GSAP animations
  useEffect(() => {
    if (logoRef.current && logoRef2.current && navRef.current) {
      gsap.to([logoRef.current, logoRef2.current], {
        fontSize: "40px",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "+=1500",
          scrub: true,
        },
      });

      gsap.to(navRef.current, {
        boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
        scrollTrigger: {
          trigger: navRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  const toggleLanguage = () => {
    const nextLang = i18n.language === "en" ? "nl" : "en";
    i18n.changeLanguage(nextLang);
  };

  return (
    <nav
      ref={navRef}
      className="bg-[var(--bg)] min-h-[130px] fixed w-full z-[100] top-0 start-0"
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
          <h1
            className="text-[var(--text)] font-bold md:text-[50px] lg:text-[89px] "
            ref={logoRef}
          >
            {t("brand.part1")}
          </h1>
          <h1
            className="text-[var(--btn)] font-bold md:text-[50px] lg:text-[89px]"
            ref={logoRef2}
          >
            {t("brand.part2")}
          </h1>
        </a>
        <button
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              d="M5 7h14M5 12h14M5 17h14"
            />
          </svg>
        </button>
        <div
          className={`w-full md:block md:w-auto origin-top transition-all duration-300 ease-out overflow-hidden md:overflow-visible ${
            isOpen
              ? "max-h-[500px] opacity-100 scale-y-100"
              : "max-h-0 opacity-0 scale-y-0 md:max-h-none md:opacity-100 md:scale-y-100"
          }`}
          id="navbar-default"
        >
          <ul className="font-medium flex flex-col justify-center items-center p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft space-y-3 md:space-y-0 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
            <li>
              <a
                href="/"
                className="block py-2 px-3 font-bold text-[16px] hover:text-[var(--btn)] transition  text-[var(--text)] bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0"
                aria-current="page"
              >
                {t("nav.home")}
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="block py-2 px-3 font-bold text-[16px] hover:text-[var(--btn)] transition  text-[var(--text)]  text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
              >
                {t("nav.about")}
              </a>
            </li>
            <li>
              <a
                href="/service"
                className="block py-2 px-3 font-bold text-[16px] hover:text-[var(--btn)] transition text-[var(--text)]  text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
              >
                {t("nav.services")}
              </a>
            </li>

            <li>
              <a href="/contact">
                <button className="group cursor-pointer relative inline-flex h-[calc(48px+8px)] items-center justify-center rounded-full bg-[var(--btn)] py-1 pl-6 pr-14 font-bold text-[var(--text)]">
                  <span className="z-10 pr-2">{t("nav.contactCta")}</span>
                  <div className="absolute right-1 inline-flex h-12 w-12 items-center justify-end rounded-full bg-[var(--btn-h)] transition-[width] group-hover:w-[calc(100%-8px)]">
                    <div className="mr-3.5 flex items-center justify-center">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-neutral-50"
                      >
                        <path
                          d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                          fill="#161718"
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </button>
              </a>
            </li>
            <li>
              <button
                onClick={() => setDark(!dark)}
                className="relative w-16 h-8 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 transition-colors duration-500"
              >
                <div
                  className={`w-6 h-6 flex items-center justify-center bg-white rounded-full shadow-md transform transition-transform duration-500 ${
                    dark ? "translate-x-8 rotate-180" : ""
                  }`}
                >
                  {dark ? "🌙" : "☀️"}
                </div>
              </button>
            </li>
            <li>
              <button
                onClick={toggleLanguage}
                className="relative w-20 h-8 flex items-center bg-gray-200 dark:bg-gray-800 rounded-full px-1 text-xs font-semibold text-gray-800 dark:text-gray-100 transition-colors duration-300"
              >
                <span
                  className={`z-10 w-1/2 text-center ${
                    i18n.language === "en" ? "text-black" : "text-gray-400"
                  }`}
                >
                  EN
                </span>
                <span
                  className={`z-10 w-1/2 text-center ${
                    i18n.language === "nl" ? "text-black" : "text-gray-400"
                  }`}
                >
                  NL
                </span>
                <span
                  className={`absolute w-9 h-7 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                    i18n.language === "nl" ? "translate-x-8" : ""
                  }`}
                />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
