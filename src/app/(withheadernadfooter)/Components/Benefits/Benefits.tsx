"use client";

import React, { useRef, useEffect } from "react";
import "@fontsource/alfa-slab-one";
import Image from "next/image";

const Benefits: React.FC<any> = () => {
  const videoRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleScroll = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && videoRef.current) {
          const iframe = videoRef.current;
          // Add autoplay parameter if not already present
          const src = iframe.src;
          if (!src.includes("autoplay=1")) {
            iframe.src += "&autoplay=1";
          }
        } else if (!entry.isIntersecting && videoRef.current) {
          const iframe = videoRef.current;
          // Remove autoplay parameter to pause the video
          const src = iframe.src.replace("&autoplay=1", "");
          iframe.src = src;
        }
      });
    };

    const observer = new IntersectionObserver(handleScroll, {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    });

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <div
      style={{
        height: 1000,
        backgroundColor: "#01233C",
        backgroundImage:
          "url(https://res.cloudinary.com/dixi57x2b/image/upload/v1722065608/ddelcmowd2nwujhgweni.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0px 120px",
        color: "white",
        position: "relative",
        zIndex: 1,
        flexWrap: "wrap",
      }}
    >
      <div
        style={{
          flex: 1,
          marginRight: "20px",
          zIndex: 2,
          width: "400px",
          alignSelf: "center",
          justifySelf: "center",
          marginTop: 10,
        }}
      >
        <h1
          style={{
            fontSize: "2.8em",
            fontWeight: "400",
            color: "#01233C",
            width: "450px",
            margin: "auto",
            marginBottom: "4px",
            fontFamily: "Alfa Slab One",
            textAlign: "center",
          }}
        >
          MISSION 1 CRORE HAPPY TRADERS
        </h1>
        <p
          style={{
            fontSize: "1.3em",
            color: "#344f63",
            fontWeight: 700,
            width: "440px",
            margin: "auto",
            marginBottom: "20px",
            lineHeight: 1.2,
            fontFamily: "Inter",
          }}
        >
          Master the art of selecting stocks with Stocktutor&apos;s financial
          experts simplifying all the strategies to maximize your profits and
          minimize your loss
        </p>
        <ul
          style={{
            listStyle: "none",
            color: "#161a1d",
            fontWeight: 700,
            display: "flex",
            margin: "auto",
            maxWidth: "90%",
            fontFamily: "Inter",
          }}
        >
          <div style={{ margin: "auto" }}>
            <li style={{ marginBottom: "10px", lineHeight: 1.2 }}>
              12k+ <br /> Students enrolled
            </li>
            <li style={{ marginBottom: "10px", lineHeight: 1.2 }}>
              12+ <br />
              Certified Courses
            </li>
          </div>
          <div style={{ margin: "auto" }}>
            <li style={{ marginBottom: "10px", lineHeight: 1.2 }}>
              28k+ <br />
              Trading Community
            </li>
            <li style={{ marginBottom: "10px", lineHeight: 1.2 }}>
              6+ <br />
              Expert Trainers
            </li>
          </div>
        </ul>
      </div>

      <div
        style={{
          //   flex: 1,
          //   position: "relative",
          height: "540px",
          width: "45vw",
          border: "2px solid red",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* <iframe
          ref={videoRef}
          id="vimeoPlayer"
          src="https://player.vimeo.com/video/990465640?badge=0&autopause=0&player_id=0&app_id=58479&loop=1&controls=0"
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
          style={{
            position: "absolute",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            zIndex: "1",
            border: "none",
            boxSizing: "border-box",
            backgroundColor: 'white'
          }}
          title="Crash course video"
        ></iframe> */}

        <Image
          src={"/tutor.png"}
          alt="group"
          width={500}
          height={500}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
          style={{ width: "42%", height: "auto" }}
        />
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .testimonialContainer {
            padding: 0 60px;
          }

          .testimonialTitle {
            font-size: 2.2em;
          }

          .testimonialDescription {
            font-size: 1.1em;
          }

          .testimonialVideo {
            height: 360px;
          }
        }

        @media (max-width: 768px) {
          .testimonialContainer {
            padding: 0 40px;
            flex-direction: column;
            height: auto;
          }

          .testimonialContent {
            margin-right: 0;
            text-align: center;
          }

          .testimonialStats {
            flex-direction: column;
            align-items: center;
            width: auto;
          }

          .testimonialVideo {
            height: 300px;
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .testimonialContainer {
            padding: 0 20px;
            flex-direction: column;
          }

          .testimonialTitle {
            font-size: 1.8em;
          }

          .testimonialDescription {
            font-size: 1em;
          }

          .testimonialVideo {
            height: 200px;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Benefits;
