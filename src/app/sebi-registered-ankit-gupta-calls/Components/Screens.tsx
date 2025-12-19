import Image from 'next/image';
import React from 'react';

function Screens() {
    return (
        <div className="py-10 bg-white lg:py-24 px-4 lg:px-36 ">
            <h1 className="text-gray-500 text-3xl sm:text-4xl lg:text-5xl leading-snug text-center mb-8">
            Latest advice from 
                <span className="text-blue-500"> our Experts</span>
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="flex justify-center">
                    <Image src='/Artboard1.jpg' alt='Artboard 1' height={1080} width={1920} className="rounded-lg shadow-lg object-cover" />
                </div>
                <div className="flex justify-center">
                    <Image src='/Artboard2.jpg' alt='Artboard 2' height={1080} width={1920} className="rounded-lg shadow-lg object-cover" />
                </div>
                <div className="flex justify-center">
                    <Image src='/Artboard3.jpg' alt='Artboard 3' height={1080} width={1920} className="rounded-lg shadow-lg object-cover" />
                </div>
            </div>
        </div>
    );
}

export default Screens;
