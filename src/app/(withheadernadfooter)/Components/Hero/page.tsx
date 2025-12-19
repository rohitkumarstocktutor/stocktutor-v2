import React from "react";
import Image from "next/image";
import "@fontsource/poppins";
import "@fontsource/alfa-slab-one";
import styles from './page.module.css';

function Hero() {
  return (
    <>
      <div className="bg-cover bg-center bg-no-repeat h-[60vh] md:h-[85vh] flex flex-col justify-center items-center text-center p-4 sm:p-6 md:p-8 bg-[url('/hero.png')]">
        <h1
          className={`${styles.animatedh1} text-white pt-10 text-[30px] sm:text-[40px] md:text-5xl lg:text-6xl xl:text-7xl font-serif max-w-[95%] sm:max-w-[90%] md:max-w-[80%] lg:max-w-[70%] mx-auto leading-[1.2] sm:leading-[1.4] md:leading-[1.6] lg:leading-[1.8] xl:leading-snug`}
          style={{ fontFamily: "alfa slab one" }}
        >
          <span className="text-[#ffbf00]">MASTER </span>
          <span className="font-sans font-bold">THE ART OF SELECTING</span>
          <span className="text-[#ffbf00]"> STOCKS</span> WITH STOCKTUTOR
        </h1>
      </div>
      <Image
        src="/arrow.png"
        width={1920}
        height={1080}
        alt="backgroundImage"
        className="absolute top-[45%] sm:top-[50%] md:top-[60%] lg:top-[65%] left-[50%] sm:left-[55%] md:left-[75%] lg:left-[80%] xl:left-[70%] w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32 transform -translate-x-1/2"
      />
    </>
  );
}

export default Hero;
