import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./hero.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "../../components/Navbar/Navbar";
import Back1 from "../../assets/images/pexels-fotios-photos-16129724.jpg";
import Back2 from "../../assets/images/pexels-kevin-ku-92347-577585.jpg";
import Back3 from "../../assets/images/pexels-hiteshchoudhary-693859.jpg";
import Back4 from "../../assets/images/pexels-goumbik-574069.jpg";
import Back5 from "../../assets/images/pexels-markusspiske-4439901.jpg";
import Back6 from "../../assets/images/pexels-markusspiske-177598.jpg";
import ReactSmoothScroll from "../../components/serviceCard/ReactSmoothScroll";
import Footer from "../../components/Footer/Footer";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const images = heroRef.current.querySelectorAll(".images img");

    ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: `+=${window.innerHeight * 4}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,

      onUpdate: (self) => {
        const progress = self.progress;

        const maskImages =
          heroRef.current.querySelectorAll(".images .mask-img");

        const totalImages = maskImages.length;
        const segmentSize = 1 / totalImages;

        maskImages.forEach((img, index) => {
          const imageStart = index * segmentSize;
          const imageEnd = (index + 1) * segmentSize;

          let imageProgress = 0;

          if (progress >= imageStart && progress <= imageEnd) {
            imageProgress = (progress - imageStart) / segmentSize;
          } else if (progress > imageEnd) {
            imageProgress = 1;
          }

          const leftgradie = 50 - imageProgress * 50;
          const rightgradie = 50 + imageProgress * 50;
          const deg = 90 + imageProgress * 40;

          gsap.set(img, {
            maskImage: `linear-gradient(${deg}deg, black ${leftgradie}%, transparent ${leftgradie}%, transparent ${rightgradie}%, black ${rightgradie}%)`,
          });
        });
      },
    });
  }, []);

  return (
    <>
      <Navbar />
      <section className="hero" ref={heroRef}>
        {" "}
        <div className="images">
          {" "}
          <img src={Back1} alt="image" />{" "}
          <img
            src={Back2}
            alt="image"
            className="mask-img"
            style={{
              "--index": 5,
            }}
          />{" "}
          <img
            src={Back3}
            alt="image"
            className="mask-img"
            style={{
              "--index": 4,
            }}
          />{" "}
          <img
            src={Back4}
            alt="image"
            className="mask-img"
            style={{
              "--index": 3,
            }}
          />{" "}
          <img
            src={Back5}
            alt="image"
            className="mask-img"
            style={{
              "--index": 2,
            }}
          />{" "}
          <img
            src={Back6}
            alt="image"
            className="mask-img"
            style={{
              "--index": 1,
            }}
          />{" "}
        </div>{" "}
        <div className="content">
          {" "}
          <div className="top">
            {" "}
            <div className="top-left">
              {" "}
              <p>Creative Studio</p> <p>Digital Agency</p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="center">
            {" "}
            <div className="title-center">
              {" "}
              <h1>
                Our
                <span className=" text-[var(--btn)]"> Services</span>{" "}
              </h1>{" "}
            </div>{" "}
          </div>{" "}
          <div className="bottom"> </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="last-section">
        <ReactSmoothScroll />
      </section>{" "}
      <Footer />
    </>
  );
}
