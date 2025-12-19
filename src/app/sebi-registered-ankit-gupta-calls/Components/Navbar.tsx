'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaTelegramPlane } from 'react-icons/fa';
import Popup from './Popup';

function Navbar() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const openPopup = () => setIsPopupOpen(true);
    const closePopup = () => setIsPopupOpen(false);
    return (
        <div className="p-4 bg-white flex justify-between items-center">
            {/* Logo Section */}
            <Image
                src='/logo.png'
                alt='Stock Tutor Logo'
                height={1080}
                width={1920}
                className="max-h-12 sm:max-h-14 w-auto shadow-lg rounded-xl"
            />

            {/* Join Now Button */}
            <Link href="">
                <motion.button
                    className="bg-blue-400 flex items-center py-2 px-6 sm:py-3 sm:px-8 lg:py-4 lg:px-10 mt-0 sm:mt-6 rounded-md text-sm sm:text-lg lg:text-xl font-medium hover:bg-blue-300 transition duration-200 ease-in-out shadow-md transform hover:scale-105"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsPopupOpen(true)}
                >
                    Join Now <FaTelegramPlane className="ml-2" />
                </motion.button>
            </Link>
            <Popup isOpen={isPopupOpen} onClose={closePopup} />
        </div>
    );
}

export default Navbar;
