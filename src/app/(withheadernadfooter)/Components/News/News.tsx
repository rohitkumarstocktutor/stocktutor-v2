import React from "react";
import "./News.css";
import Newscards from "./Newscards";
import MovingCards from "../Moving News/MovingCards";

const News: React.FC = () => {
  const images = [
    "https://res.cloudinary.com/dtjsipwvp/image/upload/v1725278175/news-paper_eo8fln.png",

    "https://res.cloudinary.com/dtjsipwvp/image/upload/v1725278343/news-paper2_npvo0s.png",
    
    "https://res.cloudinary.com/dtjsipwvp/image/upload/v1725278389/CD611350-844C-4390-B23B-C9870DC5B67F_1_olygjo.png"

  ];

  return (
    <div className="news-section">
      <h1
        className="text-4xl sm:text-6xl md:text-8xl lg:text-[18vh] font-extrabold sm:font-light text-[#c7c5c537] text-center lg:text-left"
        style={{
          fontFamily: "Alfa Slab One",
          fontWeight: 400,
          textAlign: "center",
        }}
      >
        IN THE NEWS
      </h1>
      <div className="hidden lg:block">
        <Newscards  />
      </div>
      <MovingCards images={images} />
    </div>
  );
};

export default News;
