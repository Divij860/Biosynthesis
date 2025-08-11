import React, { useEffect, useRef } from "react";
import Navbar from "../Components/Header";
import Hero from "../Components/Hero";
import CarouselSection from "../Components/Corousal";
import Green from "../Components/Green";
import ContactSection from "../Components/ContactSection";
import Footer from "../Components/Footer";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

const Home = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      multiplier: 1,
    });

    return () => {
      if (scroll) scroll.destroy();
    };
  }, []);

  return (
    <div ref={scrollRef} data-scroll-container>
      <section data-scroll-section>
        <Navbar />
      </section>
      <section data-scroll-section>
        <Hero />
      </section>
      <section data-scroll-section>
        <CarouselSection />
      </section>
      <section data-scroll-section>
        <Green />
      </section>
      <section data-scroll-section>
        <ContactSection />
      </section>
      <section data-scroll-section>
        <Footer />
      </section>
    </div>
  );
};

export default Home;
