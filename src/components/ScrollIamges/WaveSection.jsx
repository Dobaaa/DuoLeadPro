import { useEffect, useRef } from "react";
import { DualWaveAnimation } from "./DualWaveAnimation";
import { preloadImages } from "./preloadImages";
import "./Scroll.css";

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
            data-image={`https://picsum.photos/600/700?random=${i}`}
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
            data-image={`https://picsum.photos/600/700?random=${i + 30}`}
          >
            {item}
          </h2>
        ))}
      </div>

      <div className="image-thumbnail-wrapper">
        <img
          className="image-thumbnail"
          src="https://picsum.photos/600/700?random=1"
          alt=""
        />
      </div>
    </section>
  );
}
