import React from 'react';
import Image from 'next/image';
import '@fontsource/alfa-slab-one';

function PaymentPage() {
    return (
        <div className='min-h-screen pt-[120px] p-6 md:p-10 lg:p-20'>
            <div>
                <h3 className='text-center mb-8 text-4xl md:text-6xl lg:text-8xl text-white opacity-[25%]' style={{ fontFamily: 'alfa slab one' }}>
                    Checkout
                </h3>
            </div>
            <div className='flex flex-col lg:flex-row justify-center space-y-10 lg:space-y-0 lg:space-x-10'>
                <div className='flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-10 items-center bg-[#2C4559] p-6 rounded-xl'>
                    <Image src='/Tutor.png' alt='Tutor Image' height={200} width={200} className='object-contain' />
                    <div className='text-center md:text-left'>
                        <h3 className='text-2xl md:text-3xl lg:text-4xl text-[#FFCB42] mb-4' style={{ fontFamily: 'alfa slab one' }}>
                            Course Name
                        </h3>
                        <p className='max-w-[300px] md:max-w-[400px] text-sm md:text-md mb-4 text-gray-300'>
                            With Over 18 yrs of experience, Sachin Birla specialises in stock market trading and training, helping individuals understand the complex structure of financial markets.
                        </p>
                        <p className='text-lg md:text-2xl text-gray-300 mb-4'>
                            - by <span>Tutor Name</span>
                        </p>
                        <p>
                            <span className='text-lg md:text-2xl text-[#FFCB42] mb-4' style={{ fontFamily: 'alfa slab one', fontWeight: '400' }}>
                                Price:
                            </span>
                            <span className='text-lg md:text-2xl text-white mb-4'> ₹ 5999</span>
                        </p>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    <div className="rounded-lg bg-[#2C4559] p-6 md:p-8 lg:p-10 w-[400px] space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <label className="block text-white text-lg font-medium mb-2" htmlFor="mobile">
                                    Name
                                </label>
                                <input
                                    className="w-full px-3 py-2 placeholder-gray-400 text-white bg-[#01233C] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                    type="text"
                                    id="mobile"
                                    placeholder="Name"
                                />
                            </div>
                            <div>
                                <label className="block text-white text-lg font-medium mb-2" htmlFor="mobile">
                                    Mobile
                                </label>
                                <input
                                    className="w-full px-3 py-2 placeholder-gray-400 text-white bg-[#01233C] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                    type="text"
                                    id="mobile"
                                    placeholder="Mobile"
                                />
                            </div>
                            <div>
                                <label className="block text-white text-lg font-medium mb-2" htmlFor="email">
                                    Email
                                </label>
                                <input
                                    className="w-full px-3 py-2 placeholder-gray-400 text-white bg-[#01233C] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                    type="email"
                                    id="email"
                                    placeholder="Email"
                                />
                            </div>
                            <div>
                                <label className="block text-white text-lg font-medium mb-2" htmlFor="email">
                                    Coupon Code
                                </label>
                                <input
                                    className="w-full px-3 py-2 placeholder-gray-400 text-white bg-[#01233C] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                    type="email"
                                    id="email"
                                    placeholder="Coupon Code"
                                />
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <button
                                className="w-full px-4 py-2 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
                                type="submit"
                            >
                                Pay Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaymentPage;
