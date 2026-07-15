import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function ProjectCarousel({ screenshots }) {
  return (
    <div className="w-full">

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop
        spaceBetween={20}
        slidesPerView={1}
        className="rounded-2xl overflow-hidden"
      >
        {screenshots.map((shot, index) => (
          <SwiperSlide key={index}>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">

              <img
                src={shot.image}
                alt={shot.alt}
                className="aspect-video w-full object-cover"
              />

              <div className="border-t border-white/10 bg-black/40 px-5 py-4">

                <h3 className="font-semibold text-white">
                  {shot.title}
                </h3>

              </div>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}

export default ProjectCarousel;