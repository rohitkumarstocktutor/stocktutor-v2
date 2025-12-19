"use client"
import React, { useEffect, useState } from "react";
import HoverCard from "../HoverCard/HoverCard";
import "@fontsource/alfa-slab-one";
import "./OfferingSection.css";

interface CardData {
  image: string;
  title: string;
  description: string;
  gifSrc: string;
}

const OfferingSection: React.FC = () => {
  const [activeCardIndex, setActiveCardIndex] = useState<any>(0);

  const cardsData: CardData[] = [
    {
      image: "https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/LiveMCThumb.png",
      title: "LIVE MASTERCLASS",
      description: "Dive into the world of 'Derivatives' with our course designed for everyone",
      gifSrc: "https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/Live+MC.webp",
    },
    {
      image: "https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/VirtualTradingThumb.png",
      title: "VIRTUAL TRADING",
      description: "Dive into the world of 'Derivatives' with our course designed for everyone",
      gifSrc: "https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/Virtual+Trading.webp",
    },
    {
      image: "https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/BootcampThumb.png",
      title: "7 DAYS BOOTCAMPS",
      description: "Dive into the world of 'Derivatives' with our course designed for everyone",
      gifSrc: "https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/Bootcamp.webp",
    },
  ];

  useEffect(() => {
    setActiveCardIndex(0);
  }, []);

  const handleHover = (index: number) => {
    setActiveCardIndex(index);
  };

  return (
    <div className="offering-section">
     

      <h1
        className="m-auto text-5xl sm:text-6xl md:text-8xl lg:text-[18vh] text-[#c7c5c537] my-4 sm:my-4 md:my:6 lg:my-8"
        style={{ fontFamily: "Alfa Slab One", fontWeight:500 }}
      >
        OFFERING
      </h1>

      <div className="cards-container">
        {cardsData.map((card, index) => (
          <HoverCard
            key={index}
            image={card.image}
            title={card.title}
            description={card.description}
            gifSrc={card.gifSrc}
            isActive={index === activeCardIndex}
            onHover={() => handleHover(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default OfferingSection;
