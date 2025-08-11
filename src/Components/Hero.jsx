import { useEffect, useRef } from "react";
import { HiArrowRight } from "react-icons/hi";
import { HeroImage } from "../assets/assets";
import gsap from "gsap";

const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-badge", {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });

      gsap.from(".hero-title", {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".hero-desc", {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out",
      });

      gsap.from(".hero-btn", {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: "back.out(1.7)",
      });

      gsap.from(".hero-image", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.8,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="w-full flex flex-col items-center text-center py-8 sm:py-10 overflow-hidden"
    >
      <div className="hero-badge flex flex-wrap justify-center sm:flex-nowrap items-center bg-[#EEEEEE] px-3 sm:px-4 py-1 rounded-full mb-4 text-xs sm:text-sm">
        <span className="w-2 h-2 bg-primary rounded-full"></span>
        <div className="text-secondary flex items-center gap-2 sm:gap-3">
          <div className="w-3 h-3 rounded-full bg-[#3F7D58]"></div>
          Top Agro Researcher’s
        </div>
      </div>

      <h1 className="hero-title font-montserrat font-bold leading-tight text-2xl sm:text-3xl md:text-5xl px-4 sm:px-0">
        Cultivating Next-Gen Growth
        <br className="hidden sm:block" /> in Agriculture
      </h1>

      <p className="hero-desc mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#636363] max-w-md sm:max-w-xl px-4 sm:px-0">
        Empowering farmers with smarter tools, bigger yields, and greener
        solutions
      </p>

      <button className="hero-btn mt-4 flex items-center justify-center gap-2 bg-[#262A2D] text-white px-5 py-2 text-sm sm:text-base rounded-2xl transition duration-300">
        Get Started <HiArrowRight size={18} />
      </button>

      <div className="mt-6 sm:mt-8 h-[220px] sm:h-[500px] w-full overflow-hidden">
        <img
          src={HeroImage}
          alt="Hero"
          className="hero-image w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Hero;
