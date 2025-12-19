'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaTelegramPlane } from "react-icons/fa";
import { motion } from 'framer-motion';
import Popup from './Popup';

function HeroSection() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const openPopup = () => setIsPopupOpen(true);
    const closePopup = () => setIsPopupOpen(false);
    return (
        <div className="flex bg-white flex-col lg:flex-row justify-between items-center lg:h-[80vh] p-8 lg:p-20 ">
            <motion.div 
                className="flex flex-col justify-center items-center md:items-start text-center lg:text-left"
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
                <h1 className="text-gray-500 text-4xl lg:text-7xl leading-snug font-semibold">
                    Get FREE Trading Calls from <span className="text-blue-500">SEBI Registered Experts</span>
                </h1>
                <p className="text-gray-500 text-lg lg:text-xl mt-4 max-w-xl mx-auto lg:mx-0">
                    Join Stock Tutor Telegram Channel for Free Trading Tips and Strategies
                </p>
                <Link href="">
                    <motion.button 
                        className="bg-blue-400 flex items-center py-3 px-8 lg:py-4 lg:px-16 mt-6 rounded-md text-lg lg:text-xl font-medium hover:bg-blue-300 transition duration-200 ease-in-out shadow-md transform hover:scale-105"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsPopupOpen(true)}
                    >
                        Join Telegram Channel Now<FaTelegramPlane className="ml-2" />
                    </motion.button>
                </Link>
                
            </motion.div>
            <Popup isOpen={isPopupOpen} onClose={closePopup} />
            <motion.div
                className="mt-8 lg:mt-0"
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
                <Image
                    src="/landing.jpg"
                    alt="Landing Image"
                    height={1080}
                    width={1920}
                    className="max-w-[300px] lg:max-w-[450px] rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105"
                />
            </motion.div>
        </div>
    );
}

export default HeroSection;
