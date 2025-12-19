"use client";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./carousel.module.css";
import "@fontsource/alfa-slab-one";
import Image from "next/image";
import { getAllCourses } from "@/app/services/course.service";
import Link from "next/link";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const NextArrow = (props: any) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} ${styles.nextArrow}`}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    />
  );
};

const PrevArrow = (props: any) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} ${styles.prevArrow}`}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    />
  );
};

const Carousel: React.FC = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      const data = await getAllCourses();
      setCourses(data);
      setLoading(false);
    };

    fetchCourses();
  }, []);

  const settings = {
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    infinite: true,
    speed: 1500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
      <div>
        <h1
          className="flex pl-5 sm:pl-4 md:pl-8 opacity-[25%] lg:pl-16 text-white pt-8 sm:pt-8 md:pt-12 lg:pt-12 pb-8 sm:pb-8 md:pb-0 lg:pb-2 text-5xl sm:text-5xl md:text-6xl lg:text-9xl tracking-wider"
          style={{ fontFamily: "Alfa Slab One" }}
        >
          COURSES
        </h1>
      </div>
      <Slider {...settings} className={styles.slider}>
        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <div key={index}>
                <div className={`${styles.card} flex flex-col items-center`}>
                  <Skeleton className="w-full h-64 sm:h-48 rounded-lg" />
                  <div className="flex flex-col items-center p-2">
                    <Skeleton height={40} width={150} className="mb-2" />
                    <Skeleton height={20} width={100} />
                  </div>
                </div>
              </div>
            ))
          : courses.map((course, index) => (
              <div key={index}>
                <div className={styles.card}>
                  <div className={styles.secondcard}>
                    <Image
                      src={course.tutor.image}
                      alt={course.title}
                      width={500}
                      height={500}
                      className={styles.image}
                      loading="lazy"
                    />
                    <div className={styles.content}>
                      <p className={styles.cardhead}>COURSES INCLUDE</p>
                      <h3 className={styles.heading}>{course.title}</h3>
                      <p className={styles.description}>{course.shortSummary}</p>
                      <Link href={`/all-courses/${course?.slug}`}>
                        <button className={styles.button}>Know more</button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
      </Slider>
    </>
  );
};


export default Carousel;
