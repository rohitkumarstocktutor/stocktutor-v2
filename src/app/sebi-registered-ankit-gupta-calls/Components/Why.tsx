'use client'; 
import React from 'react';
import { MdOutlineSecurity } from "react-icons/md";
import { GrUserExpert } from "react-icons/gr";
import { TbMessageFilled } from "react-icons/tb";
import { TbChartCandleFilled } from "react-icons/tb";
import { motion } from 'framer-motion';

function Why() {
    // Animation variant for cards
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeInOut' } },
        hover: { scale: 1.05, transition: { duration: 0.3 } },
    };

    return (
        <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
            <h1 className="text-gray-500 text-2xl lg:text-4xl text-center font-semibold mb-8">
                <span className="text-blue-400">Why Stock Tutor's</span> Telegram Channel?
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 m-auto p-4 rounded-2xl lg:p-8 max-w-7xl bg-black">
                {/* Card 1 */}
                <motion.div 
                    className="bg-black text-white hover:text-black hover:bg-white rounded-2xl p-6 flex flex-col items-center justify-start transition-colors"
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                >
                    <MdOutlineSecurity className="text-4xl mb-8" />
                    <span className="font-semibold text-2xl text-center">Authentic and Secure</span>
                    <p className="text-center mt-4">Get advice directly from SEBI registered experts, avoiding unauthentic Telegram channel advisories.</p>
                </motion.div>

                {/* Card 2 */}
                <motion.div 
                    className="bg-black text-white hover:text-black hover:bg-white rounded-2xl p-6 flex flex-col items-center justify-start transition-colors"
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                >
                    <GrUserExpert className="text-4xl mb-8" />
                    <span className="font-semibold text-2xl text-center">Expert Insights</span>
                    <p className="text-center mt-4">Access the vast experience of SEBI registered experts.</p>
                </motion.div>

                {/* Card 3 */}
                <motion.div 
                    className="bg-black text-white hover:text-black hover:bg-white rounded-2xl p-6 flex flex-col items-center justify-start transition-colors"
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                >
                    <TbMessageFilled className="text-4xl mb-8" />
                    <span className="font-semibold text-2xl text-center">Daily Trading Signals</span>
                    <p className="text-center mt-4">Start each trading day with actionable signals from seasoned experts.</p>
                </motion.div>

                {/* Card 4 */}
                <motion.div 
                    className="bg-black text-white hover:text-black hover:bg-white rounded-2xl p-6 flex flex-col items-center justify-start transition-colors"
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                >
                    <TbChartCandleFilled className="text-4xl mb-8" />
                    <span className="font-semibold text-2xl text-center">Diverse Trading Categories</span>
                    <p className="text-center mt-4">Explore various trading segments including NIFTY, Bank NIFTY, Option Trading, Equity, Intraday and Commodity with expert insights.</p>
                </motion.div>
            </div>
        </div>
    );
}

export default Why;
