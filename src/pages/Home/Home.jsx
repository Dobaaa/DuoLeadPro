import { useEffect, useState } from "react";
import RotateBtn from "../../components/btns/RotateBtn/RotateBtn";
import GhoulCards from "../../components/Card/ProjectCard/GhoulCards";
import Testimonials from "../../components/Card/ReviewCard/Testimonials";
import ThreeDCard from "../../components/Card/TreeDCard/ThreeD";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import WaveSection from "../../components/ScrollIamges/WaveSection";
import Swiperr from "../../components/swiper/swiper";
import { initSmoothScroll } from "../../components/ScrollIamges/smoothScroll";
import { useTranslation } from "react-i18next";
import Faq from "./Faq";

function Home() {
  const [dark, setDark] = useState(false);

  const { t } = useTranslation();
  useEffect(() => {
    initSmoothScroll();
  }, []);
  return (
    <>
      <Navbar dark={dark} setDark={setDark} />
      <div className="Landing flex items-center  justify-center text-[var(--text)] h-[100vh] bg-[var(--bg)]   ">
        <div className="container  lg:mt-0 text-center flex flex-col justify-center items-center py-7 px-7 - ">
          <h1 className="font-bold text-[30px] md:text-[65px] leading-[110%]">
            {t("hero.titleLine1")} <br />
            {t("hero.titleLine2")} <br /> {t("hero.titleLine3")}
          </h1>
          <p className=" text-[16px] my-6">
            {t("hero.textLine1")}
            <br />
            {t("hero.textLine2")}
          </p>
          <RotateBtn />
        </div>
      </div>
      <Swiperr />
      <ThreeDCard dark={dark} />
      <WaveSection />
      <GhoulCards />
      <Testimonials />
      <Faq />
      <Footer />
    </>
  );
}

export default Home;
