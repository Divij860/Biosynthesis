import { useRef, useEffect } from "react";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { Carousal1, Carousal2, Carousal3, Carousal4 } from "../assets/assets";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const CarouselSection = () => {
  const items = [
    { img: Carousal1, title: "Organic Farm" },
    { img: Carousal2, title: "Organic Fertilizer" },
    { img: Carousal3, title: "Technology Irrigation" },
    { img: Carousal4, title: "Agricultural Monitoring" },
    { img: Carousal1, title: "Organic Fertilizer" },
    { img: Carousal2, title: "Technology Irrigation" },
  ];

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current && swiperRef.current.params) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <section className="w-full pt-14">
      <div className="flex flex-col px-16 md:flex-row md:items-start md:justify-between mb-20">
        <p className="text-sm md:text-base font-semibold mb-4 md:mb-0">2025</p>
        <p className="text-[#636363] max-w-2xl">
          At <span className="text-[#3F7D58] font-semibold">BioSynthesis</span>,
          we’re growing a greener, smarter future for agriculture. With innovative tools
          and sustainable solutions, we help farmers boost yields, cut waste, and protect
          the planet. Together, we’re cultivating healthier crops, stronger communities,
          and a brighter tomorrow.
        </p>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={24}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {items.map((item, i) => (
          <SwiperSlide
            key={i}
            className={`${i % 2 === 0 ? "sm:mt-8" : "sm:mb-40"} relative`}
            style={{ height: "400px" }}
          >
            <div className="absolute top-0 left-0 w-full px-3 pt-3 -z-10 flex items-center justify-between">
              <p className="text-2xl font-semibold">Get<br/> Started Now</p>
              <button className="bg-[#3F7D58] p-2 rounded-full text-white hover:bg-green-600 transition">
                <HiOutlineArrowUpRight size={18} />
              </button>
            </div>
            <div className="group rounded-xl shadow-lg bg-white w-full h-full transform transition-transform duration-300 hover:translate-y-30 relative">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover sm:rounded-xl"
              />
              <p className="absolute -bottom-10 right-3 text-gray-800 px-2 py-1 text-sm rounded transition-transform duration-300">
                {item.title}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex relative bottom-20 sm:ml-40 ml-0 sm:gap-4 sm:justify-start justify-around z-10 sm:mt-16">
        <button
          ref={prevRef}
          className="p-2 bg-white w-10 h-10 flex justify-center items-center border-2 rounded-full hover:text-white hover:bg-black transition"
        >
          <FaChevronLeft />
        </button>
        <button
          ref={nextRef}
          className="p-2 bg-white w-10 h-10 flex justify-center items-center border-2 rounded-full hover:text-white hover:bg-black transition"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default CarouselSection;
