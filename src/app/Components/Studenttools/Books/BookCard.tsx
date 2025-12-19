"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface BookCardProps {
  title: string;
  imageUrl: string;
  pdfUrl: string;
}

const BookCard: React.FC<BookCardProps> = ({ title, imageUrl, pdfUrl }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`p-4 bg-white shadow rounded-lg flex flex-col items-center transform transition-transform duration-800 
        ${isVisible ? "animate-slideIn" : "opacity-0"}`}
    >
      <Image
        src={imageUrl}
        alt={title}
        width={400}
        height={400}
        className="rounded-lg"
      />
      <p className="mt-2 text-center text-lg font-medium">{title}</p>
      <a
        href={pdfUrl}
        target="_blank"
        download
        className="mt-2 inline-block px-4 py-2 bg-[#01233c] text-white rounded-lg"
      >
        Download
      </a>
    </div>
  );
};

export default BookCard;
