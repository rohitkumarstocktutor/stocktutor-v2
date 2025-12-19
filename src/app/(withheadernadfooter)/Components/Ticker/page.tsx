import React from 'react';
import styles from './Ticker.module.css';
import { Righteous } from 'next/font/google';
import Image from 'next/image';
const images = [
  '/Slider.png',
  '/Slider.png',
];

const Ticker: React.FC = () => {
  return (
    <>
      <div>
        <h1 className='flex justify-start pl-16 opacity-20 text-white pt-12 text-8xl font-bold alfa-slab-one-regular tracking-wider'>TESTIMONIALS</h1>
      </div>
      <div className={styles['ticker-container']}>
        <div className={styles['ticker-content']}>
          {images.map((image, index) => (
            <div key={index + images.length} className={styles['ticker-item']}>
              <Image src={image} alt={`Ticker ${index}`} className={styles['ticker-image']} width={2000} height={400}/>
              </div>
          ))}
        </div>
      </div>
      </>

  );
};

export default Ticker;
