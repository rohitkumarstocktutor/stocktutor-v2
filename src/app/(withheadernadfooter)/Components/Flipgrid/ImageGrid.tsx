import React from "react";
import styles from "./page.module.css";
import Image from "next/image";
import "@fontsource/alfa-slab-one";

const ImageGridBox: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-center items-center lg:justify-around p-8 lg:p-16 my-4">
      <div className="flex flex-col gap-8 lg:gap-10">
        <div className="flex flex-col sm:flex-row gap-8 lg:gap-10">
          <div className={`${styles["flip-card"]} w-64 sm:w-72 lg:w-96 h-48 lg:h-56`}>
            <div className={styles["flip-card-inner"]}>
              <div
                className={`${styles["flip-card-front"]} rounded-xl bg-[url('/certificate.jpg')] bg-no-repeat bg-cover`}
              />
              <div className={styles["flip-card-back"]}>
                <p className="text-lg font-semibold mb-2 border-b border-white pb-1">BSE CERTIFICATION</p>
                <p className="text-sm">
                  Master the art of selecting stocks with Stocktutor’s financial experts simplifying all the strategies to maximize your profits and minimize your loss.
                </p>
              </div>
            </div>
          </div>

          <div className={`${styles["flip-card"]} w-64 sm:w-72 lg:w-72 h-48 lg:h-56`}>
            <div className={styles["flip-card-inner"]}>
              <div
                className={`${styles["flip-card-front"]} rounded-xl bg-[url('/marky.png')] bg-no-repeat bg-cover`}
              />
              <div className={styles["flip-card-back"]}>
                <p className="text-lg font-semibold mb-2 border-b border-white pb-1">AWARDED</p>
                <p className="text-sm">
                  Master the art of selecting stocks with Stocktutor’s financial experts simplifying all the strategies to maximize your profits and minimize your loss.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 lg:gap-10">
          <div className={`${styles["flip-card"]} w-64 sm:w-72 lg:w-72 h-48 lg:h-56`}>
            <div className={styles["flip-card-inner"]}>
              <div
                className={`${styles["flip-card-front"]} rounded-xl bg-[url('/sachincertificate.png')] bg-no-repeat bg-cover`}
              />
              <div className={styles["flip-card-back"]}>
                <p className="text-lg font-semibold mb-2 border-b border-white pb-1">BSE CERTIFICATION</p>
                <p className="text-sm">
                  Master the art of selecting stocks with Stocktutor’s financial experts simplifying all the strategies to maximize your profits and minimize your loss.
                </p>
              </div>
            </div>
          </div>

          <div className={`${styles["flip-card"]} w-64 sm:w-72 lg:w-96 h-48 lg:h-56`}>
            <div className={styles["flip-card-inner"]}>
              <div
                className={`${styles["flip-card-front"]} rounded-xl bg-[url('/group.png')] bg-no-repeat bg-cover`}
              />
              <div className={styles["flip-card-back"]}>
                <p className="text-lg font-semibold mb-2 border-b border-white pb-1">BSE CERTIFICATION</p>
                <p className="text-sm">
                  Master the art of selecting stocks with Stocktutor’s financial experts simplifying all the strategies to maximize your profits and minimize your loss.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 lg:mt-0 lg:ml-20">
        <h1 className="hidden lg:block text-[40px] md:text-[80px] lg:text-[120px] font-bold text-stone-100 opacity-25 tracking-widest text-center leading-none" style={{ fontFamily: "Alfa Slab One" }}>
          WE'RE THE ONLY ONE
        </h1>
        
      </div>

        <Image
        src="/curarrow4.png"
        width={150}
        height={150}
        alt=""
        priority
        className="absolute left-[50%] md:left-[90%] lg:left-[80%] mx-auto my-auto top-[120%] md:top-[240%] lg:top-[250%] xl:left-[80%]"
      />
      
    </div>
  );
};

export default ImageGridBox;
