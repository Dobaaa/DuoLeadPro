import { useRef } from "react";
import "./ThreeDCard.css";
import {
  faChartColumn,
  faGlobe,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

export default function ThreeDCard({ dark = false }) {
  const { t } = useTranslation();
  const cardRefs = useRef([]);
  const glowRefs = useRef([]);
  const contentRefs = useRef([]);

  const handleMouseMove = (index, e) => {
    const card = cardRefs.current[index];
    const content = contentRefs.current[index];
    const glow = glowRefs.current[index];

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const percentX = (x - centerX) / centerX;
    const percentY = -((y - centerY) / centerY);

    // Rotate card
    card.style.transform = `perspective(1000px) rotateY(${percentX * 15}deg) rotateX(${percentY * 15}deg)`;

    // Pop-out content
    content.style.transform = "translateZ(40px)";

    // Glow effect
    glow.style.opacity = "1";
    glow.style.setProperty("--x", `${x}px`);
    glow.style.setProperty("--y", `${y}px`);
    glow.className = dark
      ? "glow glow-dark opacity-100"
      : "glow glow-light opacity-100";
  };

  const handleMouseLeave = (index) => {
    const card = cardRefs.current[index];
    const content = contentRefs.current[index];
    const glow = glowRefs.current[index];

    card.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
    content.style.transform = "translateZ(0px)";
    glow.style.opacity = "0";
  };

  const cardsData = [
    { icon: faGlobe, title: t("stats.firstValue"), desc: t("stats.firstDesc") },
    {
      icon: faUsers,
      title: t("stats.secondTitle"),
      desc: t("stats.secondDesc"),
    },
    {
      icon: faChartColumn,
      title: t("stats.thirdValue"),
      desc: t("stats.thirdDesc"),
    },
  ];

  return (
    <div className="cards relative w-full flex flex-col items-center lg:flex-row justify-center gap-16 py-16 bg-[var(--bg)]">
      {cardsData.map((card, i) => (
        <div
          key={i}
          ref={(el) => (cardRefs.current[i] = el)}
          onMouseMove={(e) => handleMouseMove(i, e)}
          onMouseLeave={() => handleMouseLeave(i)}
          className={`tilt-card w-80 h-96 rounded-2xl shadow-2xl relative cursor-pointer transition-all duration-300 ease-out hover:scale-105 ${
            dark
              ? "bg-gradient-to-br from-purple-700 to-pink-500"
              : "bg-gradient-to-br from-green-400 to-green-200"
          }`}
        >
          {/* Glow layer */}
          <div
            ref={(el) => (glowRefs.current[i] = el)}
            className={`glow opacity-0 absolute inset-0 rounded-2xl transition-opacity duration-300 ${
              dark ? "glow-dark" : "glow-light"
            }`}
          ></div>

          {/* Content */}
          <div
            ref={(el) => (contentRefs.current[i] = el)}
            className="tilt-card-content p-6 flex flex-col h-full justify-between relative z-10 transition-transform duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <FontAwesomeIcon icon={card.icon} className="text-3xl py-4" />
              <h2
                className={`text-3xl font-bold mb-2 ${dark ? "text-white" : "text-black"}`}
              >
                {card.title}
              </h2>
              <p className={`${dark ? "text-gray-200" : "text-gray-800"} py-3`}>
                {card.desc}
              </p>
            </div>
            <button
              className={`w-full py-2 rounded-lg font-semibold transform transition hover:scale-105 active:scale-95 ${
                dark ? "bg-white text-purple-700" : "bg-green-400 text-black"
              }`}
            >
              {t("stats.button")}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
