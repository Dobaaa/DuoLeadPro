import { useEffect, useRef, useState } from "react";
import "./reactSmoothScroll.css";
import Servive1 from "../../assets/images/close-up-crystal-globe.jpg";
import Servive2 from "../../assets/images/53755.jpg";
import Servive3 from "../../assets/images/pexels-pavel-danilyuk-5520301.jpg";
import Servive4 from "../../assets/images/pexels-kindelmedia-7688102.jpg";
import Servive5 from "../../assets/images/one-world-peace-connection-relationship-interconnection-concept.jpg";
import ScrollItem from "./ScrollItem";
const itemsData = [
  {
    title: "Global IT & Sales Staffing",
    img: Servive1,
    ratio: "700/525",
    desc: "Global IT & Sales Staffing.",
  },
  {
    title: "Conversion-Boosting Website Development",
    img: Servive2,
    ratio: "700/460",
    desc: "Conversion-Boosting Website Development.",
  },
  {
    title: "Targeted Lead Generation & Marketing",
    img: Servive4,
    ratio: "600/450",
    desc: "Targeted Lead Generation & Marketing.",
  },
  {
    title: "IT Consulting & Scalable Solutions",
    img: Servive3,
    ratio: "600/500",
    desc: "IT Consulting & Scalable Solutions.",
  },
  {
    title: "High-performance solutions",
    img: Servive5,
    ratio: "600/455",
    desc: "IT Consulting & Scalable Solutions.",
  },
];

export default function ReactSmoothScroll() {
  const rootRef = useRef(null);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const root = document.documentElement;
      const scrollTotal = root.scrollHeight - root.clientHeight;

      if (root.scrollTop / scrollTotal > 0.4) {
        setShowBtn(true);
      } else {
        setShowBtn(false);
      }
    };

    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => {
    document.documentElement.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="rs-wrapper" ref={rootRef}>
      <main className="rs-main">
        <div className="rs-page">
          <h1 className="rs-title">#scroll</h1>

          {/* arrow */}
          <svg className="rs-arrow">
            <path className="rs-a1" d="M0 0 L30 22 L60 0"></path>
            <path className="rs-a2" d="M0 20 L30 42 L60 20"></path>
            <path className="rs-a3" d="M0 40 L30 62 L60 40"></path>
          </svg>

          <div className="rs-content">
            {itemsData.map((item, i) => (
              <ScrollItem key={i} {...item} />
            ))}
          </div>
        </div>
      </main>

      <button
        onClick={scrollTop}
        className={`rs-scrollTopBtn ${showBtn ? "rs-showBtn" : ""}`}
      >
        ↑
      </button>
    </div>
  );
}
