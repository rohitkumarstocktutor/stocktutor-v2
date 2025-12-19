"use client";
import React, { useEffect, useState } from "react";
import HoverCard from "../HoverCard/HoverCard";
import "@fontsource/alfa-slab-one";
import "./OfferingSection.css";

interface CardData {
  image: string;
  title: string;
  description: string;
  videoSrc: string;
}

const TutorsIntroVideo: React.FC = () => {
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const cardsData: CardData[] = [
    {
      image: "/Sachin.png",
      title: "LIVE MASTERCLASS",
      description: "Dive into the world of 'Derivatives' with our course designed for everyone",
      videoSrc: "/video.webp",
    },
    {
      image: "/Ayushi.png",
      title: "VIRTUAL TRADING",
      description: "Dive into the world of 'Derivatives' with our course designed for everyone",
      videoSrc: "/video.webp",
    },
    {
      image: "/Udit.png",
      title: "7 DAYS BOOTCAMPS",
      description: "Dive into the world of 'Derivatives' with our course designed for everyone",
      videoSrc: "/video.webp",
    },
  ];

  const handleHover = (index: number) => {
    setActiveCardIndex(index);
  };

  return (
    <div className="offering-section">
      <h1
        className="text-4xl sm:text-4xl md:text-6xl lg:text-8xl sm:font-light text-[#c7c5c537] mb-8 lg:mb-16 text-center lg:text-left"
        style={{ fontFamily: "Alfa Slab One", fontWeight: 400, textAlign: 'center' }}
      >
        MEET YOUR TUTORS
      </h1>
      <div className="cards-container">
        {cardsData.map((card, index) => (
          <HoverCard
            key={index}
            image={card.image}
            title={card.title}
            description={card.description}
            videoSrc={card.videoSrc}
            //@ts-ignore
            isActive={index === activeCardIndex}
            onHover={() => handleHover(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default TutorsIntroVideo;
