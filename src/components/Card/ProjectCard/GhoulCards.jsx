import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslation } from "react-i18next";

import Projone from "../../../assets/images/electric-1-cGejEZXm.jpg";
import Projtwo from "../../../assets/images/handyman-1-FeRCs5Se.jpg";
import Projthree from "../../../assets/images/plumber-1-IbvrjZ9D.jpg";
import Projfour from "../../../assets/images/plumber-7-Bc75Xl4V.jpg";
import Projfive from "../../../assets/images/roofer-1-Do_2XAIA.jpg";

gsap.registerPlugin(ScrollTrigger);

const projectImages = [Projone, Projtwo, Projthree, Projfour, Projfive];

export default function Cards3D() {
  const { t } = useTranslation();

  const modalRef = useRef(null);
  const modalCard = useRef(null);
  const gridRef = useRef([]);
  const textRef = useRef(null);

  const typingIntervalRef = useRef(null);
  const isTypingRef = useRef(false);

  const [current, setCurrent] = useState(0);

  const baseCards = t("projects.cards", { returnObjects: true });

  const cards = baseCards.map((card, index) => ({
    ...card,
    img: projectImages[index % projectImages.length],
  }));

  /* TYPEWRITER + SCROLL */
  useEffect(() => {
    const message = "OUR PROJECTS";
    const element = textRef.current;

    const typeWriter = () => {
      if (isTypingRef.current) return; // يمنع التكرار

      isTypingRef.current = true;
      clearInterval(typingIntervalRef.current);

      element.textContent = "";
      let i = 0;

      typingIntervalRef.current = setInterval(() => {
        element.textContent += message[i];
        i++;
        if (i >= message.length) {
          clearInterval(typingIntervalRef.current);
          isTypingRef.current = false;
        }
      }, 80);
    };

    ScrollTrigger.create({
      trigger: element,
      start: "top 85%",
      onEnter: typeWriter,
    });
  }, []);

  /* CURSOR BLINK */
  useEffect(() => {
    gsap.to(".cursor", {
      opacity: 0,
      repeat: -1,
      yoyo: true,
      duration: 0.5,
    });
  }, []);

  /* 3D hover */
  useEffect(() => {
    gridRef.current.forEach((card) => {
      if (!card) return;

      const handleMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -(y - centerY) / 8;
        const rotateY = (x - centerX) / 8;

        gsap.to(card, {
          rotateX,
          rotateY,
          transformPerspective: 900,
          duration: 0.3,
        });
      };

      const handleLeave = () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6 });
      };

      card.addEventListener("mousemove", handleMove);
      card.addEventListener("mouseleave", handleLeave);
    });
  }, []);

  /* MODAL */
  const openModal = (index) => {
    setCurrent(index);

    const card = gridRef.current[index];

    gsap
      .timeline()
      .to(card, { rotateY: 180, duration: 0.6 })
      .set(modalRef.current, { autoAlpha: 1 })
      .fromTo(
        modalCard.current,
        { rotateY: -180, scale: 0.6 },
        { rotateY: 0, scale: 1, duration: 0.9, ease: "power4.out" }
      );
  };

  const closeModal = () => {
    gsap
      .timeline()
      .to(modalCard.current, { rotateY: 180, scale: 0.7, duration: 0.6 })
      .to(modalRef.current, { autoAlpha: 0 });
  };

  const next = () => {
    let n = current + 1;
    if (n >= cards.length) n = 0;
    setCurrent(n);

    gsap.fromTo(
      modalCard.current,
      { rotateY: 180 },
      { rotateY: 0, duration: 0.6 }
    );
  };

  const prev = () => {
    let n = current - 1;
    if (n < 0) n = cards.length - 1;
    setCurrent(n);

    gsap.fromTo(
      modalCard.current,
      { rotateY: -180 },
      { rotateY: 0, duration: 0.6 }
    );
  };

  return (
    <>
      <div className="mt-[200px] max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 p-6 md:p-16 bg-[var(--bg)]">
        {" "}
        <h3
          className="text-4xl font-bold col-span-1 md:col-span-2 lg:col-span-3 text-center"
          style={{
            fontFamily: "monospace",
            letterSpacing: "4px",
            color: "#00ff66",
          }}
        >
          <span ref={textRef}></span>
          <span className="cursor">|</span>
        </h3>
        {cards.map((card, i) => (
          <div
            key={i}
            ref={(el) => (gridRef.current[i] = el)}
            onClick={() => openModal(i)}
            className="bg-white rounded-xl shadow-xl overflow-hidden cursor-pointer"
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            <img src={card.img} className="w-full h-52 object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-bold">{card.title}</h3>
              <p className="text-gray-600 mt-2">{card.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div
        ref={modalRef}
        className="fixed inset-0 flex items-center justify-center bg-black/70 invisible z-50"
        style={{ perspective: "1200px" }}
      >
        <div
          ref={modalCard}
          className="bg-white w-[420px] rounded-xl shadow-2xl overflow-hidden"
        >
          <img src={cards[current].img} className="w-full h-64 object-cover" />
          <div className="p-6">
            <h2 className="text-2xl font-bold">{cards[current].title}</h2>
            <p className="text-gray-600 mt-3">{cards[current].text}</p>
          </div>
        </div>

        <button onClick={prev} className="absolute left-10 text-white text-5xl">
          ❮
        </button>
        <button
          onClick={next}
          className="absolute right-10 text-white text-5xl"
        >
          ❯
        </button>
        <button
          onClick={closeModal}
          className="absolute top-34 right-10 z-[50000] text-white text-5xl cursor-pointer"
        >
          ✕
        </button>
      </div>
    </>
  );
}
