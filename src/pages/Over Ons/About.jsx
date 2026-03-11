import React, { useState, useMemo } from "react";
import "./About.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import person from "../../assets/images/leon-rossingh-CYH1ffCy.jpg";
import person2 from "../../assets/images/abood-mobarak-DMqrrTKV.jpg";

const slides = [
  {
    image: person,
    name: "Léon Rossingh.",
    quote:
      "With a sharp eye for talent and international markets, Léon leads the operational strategy of DuoLeadPro. His vision: every organization deserves access to the best global talen.",
    stats: [
      { label: "Time", value: "~4 years" },
      { label: "Visits", value: "11" },
      { label: "Funds", value: "$2,201" },
      { label: "Outcome", value: "Found housing, employment" },
    ],
  },
  {
    image: person2,
    name: "Abood Mobarak.",
    quote:
      "Abood combines technological expertise with deep knowledge of digital marketing. He is the driving force behind the innovative solutions that set DuoLeadPro apar.",
    stats: [
      { label: "Time", value: "10 years" },
      { label: "Visits", value: "14" },
      { label: "Funds", value: "$925" },
      { label: "Outcome", value: "Improved health, found employment" },
    ],
  },
  {
    image: person,
    name: "Léon Rossingh..",
    quote:
      "Maecenas vestibulum, nulla sed tincidunt viverra, lorem turpis aliquam urna, ut pretium orci purus consequat augue. Etiam a enim orci, vitae pulvinar odio.",
    stats: [
      { label: "Time", value: "3 years" },
      { label: "Visits", value: "6" },
      { label: "Funds", value: "$325" },
      { label: "Outcome", value: "Improved health, found housing" },
    ],
  },
  {
    image: person2,
    name: "Abood Mobarak.",
    quote:
      "Aliquam tempus odio adipiscing diam pellentesque rhoncus. Curabitur a bibendum est.",
    stats: [
      { label: "Time", value: "~3 years" },
      { label: "Visits", value: "6" },
      { label: "Funds", value: "$240/mo" },
      { label: "Outcome", value: "Improved health, employment" },
    ],
  },
  {
    image: person,
    name: "Léon Rossingh..",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent bibendum, lorem vel tincidunt imperdiet.",
    stats: [
      { label: "Time", value: "5 years" },
      { label: "Visits", value: "3" },
      { label: "Funds", value: "$240/mo" },
      { label: "Outcome", value: "Found housing, improved health" },
    ],
  },
  {
    image: person2,
    name: "Abood Mobarak.",
    quote:
      "Etiam a enim orci, vitae pulvinar odio. In elit urna, tincidunt a pellentesque et, scelerisque at nibh. Sed nec est sapien.",
    stats: [
      { label: "Time", value: "6 years" },
      { label: "Visits", value: "9" },
      { label: "Funds", value: "$270/mo" },
      { label: "Outcome", value: "Improved health, housing" },
    ],
  },
];

function Slide({ slide, previous }) {
  return (
    <div
      className="slide"
      style={{ "--stats": slide.stats.length }}
      data-previous={previous || undefined}
    >
      <div className="slide-name">{slide.name}</div>
      <img className="slide-image" src={slide.image} alt={slide.name} />
      {slide.quote && <div className="slide-quote">{slide.quote}</div>}
      {slide.stats.map((stat, i) => (
        <div className="slide-stat" key={i} style={{ "--i": i }}>
          <div className="stat-label">{stat.label}</div>
          <div className="stat-value">{stat.value}</div>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [prevSlideIndex, setPrevSlideIndex] = useState(null);

  const activeSlide = useMemo(() => slides[slideIndex], [slideIndex]);
  const prevSlide = useMemo(() => slides[prevSlideIndex], [prevSlideIndex]);

  const nextSlide = () => {
    setPrevSlideIndex(slideIndex); // Slide الحالي يبقى prev
    setSlideIndex((slideIndex + 1) % slides.length);

    // مسح prevSlide بعد انتهاء الـ animation
    setTimeout(() => {
      setPrevSlideIndex(null);
    }, 100); // نفس مدة --duration في CSS
  };

  return (
    <div className="">
      <Navbar />
      <div className="about py-28">
        <div class="at-container mt-16">
          <div class="at-item">
            About <span className="text-[var(--btn)]">Us</span>{" "}
          </div>
        </div>
        <div className="app">
          <svg
            viewBox="0 0 100 100"
            className="dashes"
            fill="none"
            stroke="var(--color-purple)"
            strokeDasharray="2 4 4 3 2 3 8 2 3 5"
          >
            <circle r="45" cx="50" cy="50" />
          </svg>

          {/* Slide الحالي */}
          <Slide slide={activeSlide} key={slideIndex} />

          {/* زر Next */}
          <button className="button -next" onClick={nextSlide}>
            Next
            <br />
            Story
          </button>

          {/* Slide القديم يظهر أثناء fade-out ثم يختفي */}
          {prevSlide && (
            <Slide slide={prevSlide} key={prevSlideIndex + "prev"} previous />
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
