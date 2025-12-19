'use client'
import Image from 'next/image';
import React, { useState } from 'react';

interface TabContent {
    image: string;
    content: string;
}

interface Tab {
    name: string;
    content: TabContent;
}

const tabs: Tab[] = [
    {
        name: 'Trading Platform',
        content: {
            image: '/vt.png',
            content: 'Discover the power of trading with our state-of-the-art virtual trading platform. Designed for both novice and experienced traders, our platform offers a simulated trading environment where you can practice and refine your trading strategies without financial risk. Enjoy real-time market data, advanced charting tools, and customizable trading scenarios to enhance your skills and confidence.'
        }
    },
    {
        name: 'Portfolio Analysis',
        content: {
            image: '/vt4.webp',
            content: 'Join our interactive live classes and elevate your trading skills with expert guidance. Our live sessions offer real-time learning experiences with seasoned traders who provide in-depth insights and hands-on training. Participate in engaging discussions, watch live demonstrations, and get answers to your questions on the spot. Whether you are looking to understand market trends, develop trading strategies.'
        }
    },
    {
        name: 'Virtual Money',
        content: {
            image: '/vt3.png',
            content: 'Connect, collaborate, and grow with our vibrant trading community. Our community feature provides a dynamic space where traders of all levels come together to share insights, strategies, and experiences. Engage in lively discussions, participate in group challenges, and access a wealth of collective knowledge. Whether you are seeking advice, sharing your success stories, or networking with fellow traders,'
        }
    },{
        name: 'Live Stocks',
        content: {
            image: '/vt2.png',
            content: 'Connect, collaborate, and grow with our vibrant trading community. Our community feature provides a dynamic space where traders of all levels come together to share insights, strategies, and experiences. Engage in lively discussions, participate in group challenges, and access a wealth of collective knowledge. Whether you are seeking advice, sharing your success stories, or networking with fellow traders,'
        }
    }
];

const TabComponent: React.FC = () => {
    const [activeTab, setActiveTab] = useState<number>(0);

    return (
        <>
            <div className="flex flex-col justify-center items-center px-4">
                <h1 className="text-4xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-8xl text-gray-500 text-center" style={{ fontFamily: 'alfa slab one' }}>
                    WHAT IT OFFERs?
                </h1>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center min-h-[70vh] p-4 space-y-8 md:space-y-0 md:space-x-8">
                <div className="md:w-2/5 w-full flex items-center justify-center">
                    <Image
                        height={1080}
                        width={1920}
                        priority
                        src={tabs[activeTab].content.image}
                        alt="Tab Content"
                        className="w-full h-auto max-w-full object-cover rounded-xl shadow-xl"
                        style={{ maxHeight: '80vh' }} 
                    />
                </div>
                <div className="md:w-1/2 w-full flex flex-col sticky top-0 p-4 space-y-4">
                    <div className="flex flex-row flex-wrap justify-center md:justify-start mb-4">
                        {tabs.map((tab, index) => (
                            <button
                                key={index}
                                className={`px-4 py-2 text-center border-b-2 ${activeTab === index ? 'border-blue-200 sm:text-[18px] text-[#ffcb42]' : 'border-transparent text-gray-300'} hover:border-blue-500 hover:text-blue-500 transition-all duration-300`}
                                onClick={() => setActiveTab(index)}
                            >
                                {tab.name}
                            </button>
                        ))}
                    </div>
                    <div className="p-4 text-gray-200 rounded text-justify">
                        <p>{tabs[activeTab].content.content}</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TabComponent;
