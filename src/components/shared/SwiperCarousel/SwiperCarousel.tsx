import { FC, ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "../../../styles/swiper.css";

interface SwiperCarouselProps {
  children: ReactNode[];
  className?: string;
  effect?: "slide" | "fade";
  autoplay?: boolean | { delay: number; disableOnInteraction?: boolean };
  pagination?: boolean;
  navigation?: boolean;
  loop?: boolean;
  spaceBetween?: number;
  slidesPerView?: number | "auto";
  centeredSlides?: boolean;
  breakpoints?: {
    [key: number]: {
      slidesPerView?: number;
      spaceBetween?: number;
    };
  };
}

const SwiperCarousel: FC<SwiperCarouselProps> = ({
  children,
  className = "",
  effect = "slide",
  autoplay = false,
  pagination = true,
  navigation = true,
  loop = true,
  spaceBetween = 30,
  slidesPerView = 1,
  centeredSlides = false,
  breakpoints,
}) => {
  const modules = [Autoplay, Pagination, Navigation];
  if (effect === "fade") {
    modules.push(EffectFade);
  }

  const autoplayConfig =
    typeof autoplay === "boolean"
      ? autoplay
        ? { delay: 3000, disableOnInteraction: false }
        : false
      : autoplay;

  return (
    <Swiper
      modules={modules}
      effect={effect}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      centeredSlides={centeredSlides}
      autoplay={autoplayConfig}
      pagination={
        pagination ? { clickable: true, dynamicBullets: true } : false
      }
      navigation={navigation}
      loop={loop}
      breakpoints={breakpoints}
      className={`swiper-container ${className}`}
    >
      {children.map((child, index) => (
        <SwiperSlide key={index}>{child}</SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SwiperCarousel;
