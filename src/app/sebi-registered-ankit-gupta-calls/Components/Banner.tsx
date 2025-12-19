'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import React, { useState } from 'react';
import { FaTelegramPlane } from 'react-icons/fa';
import Popup from './Popup';

function Banner() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);
  return (

    <div className="bg-gray-800 py-12 lg:py-20 px-4">
      <motion.div
        className="flex flex-col justify-center items-center text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <h1 className="text-gray-200 text-3xl sm:text-4xl lg:text-5xl leading-snug lg:px-36">
          Get Daily Trading Calls for FREE from{' '}
          <span className="text-blue-500">SEBI Registered Experts Now</span>
        </h1>
        <Link href="">
          <motion.button
            className="bg-blue-400 flex items-center py-3 px-6 sm:px-8 lg:py-4 lg:px-24 mt-6 rounded-md text-base sm:text-lg lg:text-xl font-medium hover:bg-blue-300 transition duration-200 ease-in-out shadow-md transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPopupOpen(true)}
          >
            Join Now <FaTelegramPlane className="ml-2" />
          </motion.button>
        </Link>
      </motion.div>
      <Popup isOpen={isPopupOpen} onClose={closePopup} />
    </div>
  );
}

export default Banner;
