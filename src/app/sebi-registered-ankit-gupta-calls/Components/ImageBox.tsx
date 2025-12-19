'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';

function Photo() {
  const images = ['/1.jpg', '/2.jpg', '/3.jpg']; // Add image paths here
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className='bg-white py-8 md:pt-20'>
      <h1 className="text-gray-500 text-2xl lg:text-4xl text-center font-semibold mb-8">
      Our <span className="text-blue-400">Calls Accuracy</span> 
      </h1>
      <div className="relative bg-white w-full overflow-hidden">
        <motion.div
          className="flex"
          initial={{ x: 0 }}
          animate={{ x: `-${currentIndex * 100}%` }}
          transition={{ ease: 'easeInOut', duration: 0.8 }}
          style={{ width: `${images.length * 100}%` }}
        >
          {images.map((image, index) => (
            <div key={index} className="min-w-full">
              <Image
                src={image}
                alt={`Carousel Image ${index + 1}`}
                width={1920}
                height={1080}
                className="w-[100vw] h-fit"
              />
            </div>
          ))}
        </motion.div>

        {/* Dots for carousel navigation */}
        <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${currentIndex === index ? 'bg-white' : 'bg-gray-400'
                }`}
            ></div>
          ))}
        </div>
      </div>
    </div>

  );
}

export default Photo;
