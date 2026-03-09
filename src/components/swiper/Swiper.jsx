import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Video1 from "../../assets/videos/6331338-hd_1080_1920_30fps.mp4";
import Video2 from "../../assets/videos/6931255-uhd_2160_3840_25fps.mp4";
import Video3 from "../../assets/videos/uhd_60fps.mp4";
import Video4 from "../../assets/videos/3626151-uhd_2160_4096_25fps.mp4";
import Video5 from "../../assets/videos/12896413-uhd_2160_3840_24fps.mp4";
import Video6 from "../../assets/videos/5495890-hd_1080_1920_30fps.mp4";
import Video7 from "../../assets/videos/12893579-uhd_2160_3840_24fps.mp4";
import "swiper/css";
import "./swiper.css";

export default function Swiperr() {
  return (
    <div className="baba py-8 bg-[var(--bg)]">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={5}
        spaceBetween={20}
        loop={true}
        speed={2000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        allowTouchMove={false}
        className="mySwiper"
      >
        <SwiperSlide>
          <video autoPlay muted loop playsInline>
            <source src={Video1} type="video/mp4" />
          </video>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <video autoPlay muted loop playsInline>
            <source src={Video2} type="video/mp4" />
          </video>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <video autoPlay muted loop playsInline>
            <source src={Video3} type="video/mp4" />
          </video>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <video autoPlay muted loop playsInline>
            <source src={Video7} type="video/mp4" />
          </video>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <video autoPlay muted loop playsInline>
            <source src={Video5} type="video/mp4" />
          </video>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <video autoPlay muted loop playsInline>
            <source src={Video6} type="video/mp4" />
          </video>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <video autoPlay muted loop playsInline>
            <source src={Video7} type="video/mp4" />
          </video>
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <video autoPlay muted loop playsInline>
            <source src={Video7} type="video/mp4" />
          </video>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
