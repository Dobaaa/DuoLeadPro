import { useEffect, useRef } from "react";
import { DualWaveAnimation } from "./DualWaveAnimation";
import { preloadImages } from "./preloadImages";
import "./Scroll.css";
import Scroll1 from "../../assets/images/pexels-pixabay-356043.jpg";
import Scroll2 from "../../assets/images/pexels-tranmautritam-326514.jpg";
import Scroll3 from "../../assets/images/pexels-pixabay-267507.jpg";
import Scroll4 from "../../assets/images/pexels-pixabay-265087.jpg";
import Scroll5 from "../../assets/images/pexels-goumbik-574080.jpg";
import Scroll6 from "../../assets/images/pexels-hiteshchoudhary-693859.jpg";
import Scroll7 from "../../assets/images/pexels-markusspiske-177598.jpg";
import Scroll8 from "../../assets/images/pexels-pixabay-207580.jpg";
export default function WaveSection() {
  const wrapperRef = useRef(null);

  useEffect(() => {
    let animation;

    preloadImages(wrapperRef.current).then(() => {
      animation = new DualWaveAnimation(wrapperRef.current);
      animation.init();
    });

    return () => {
      if (animation) animation.destroy();
    };
  }, []);

  const images = [
    Scroll1,
    Scroll2,
    Scroll3,
    Scroll4,
    Scroll5,
    Scroll6,
    Scroll7,
    Scroll8,
  ];

  const leftItems = [
    "Frontend Architecture",
    "Design Systems",
    "Landing Pages",
    "Product Dashboards",
    "E-commerce Flows",
    "Onboarding Journeys",
    "Conversion Funnels",
    "SaaS Platforms",
    "Admin Consoles",
    "Customer Portals",
    "Analytics Views",
    "Marketing Sites",
    "Internal Tools",
    "Component Libraries",
    "Design to Code",
    "Accessibility First",
  ];

  const rightItems = [
    "React Interfaces",
    "Next.js Apps",
    "Headless CMS",
    "API Integrations",
    "Node.js Backends",
    "Authentication Flows",
    "Payment Systems",
    "Real-time Dashboards",
    "Performance Tuning",
    "CI / CD Pipelines",
    "A/B Experiments",
    "SEO Ready",
    "Micro Frontends",
    "Design Handoffs",
    "UX Research",
    "Support & Care",
  ];

  return (
    <section
      ref={wrapperRef}
      className="dual-wave-wrapper bg-black my-[175px]"
      data-wave-number="2"
      data-wave-speed="1"
    >
      <div className="wave-column wave-column-left">
        {leftItems.map((item, i) => (
          <h2
            key={i}
            className="animated-text"
            data-image={images[i % images.length]}
          >
            {item}
          </h2>
        ))}
      </div>

      <div className="wave-column wave-column-right">
        {rightItems.map((item, i) => (
          <h2
            key={i}
            className="animated-text"
            data-image={images[(i + 4) % images.length]}
          >
            {item}
          </h2>
        ))}
      </div>

      <div className="image-thumbnail-wrapper my-35">
        <img className="image-thumbnail" src={images[0]} alt="" />
      </div>
    </section>
  );
}
