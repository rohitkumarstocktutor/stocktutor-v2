import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const AdPopup = () => {
    const [isVisible, setIsVisible] = useState(false); // Initially hidden
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true); // Show popup after 4 seconds
        }, 4000);

        return () => clearTimeout(timer); // Cleanup timer on component unmount
    }, []);

    const handleClose = () => {
        setIsVisible(false);
    };

    const handleImageClick = () => {
        router.push('http://localhost:3000/all-courses/nocode-algo-trading-bootcamp'); // Replace with your destination link
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[99] ease-in duration-300 animate-fade-in">
            <div className="relative p-4 rounded-lg shadow-lg w-11/12 sm:w-8/12 md:w-6/12 lg:w-6/12">
                <div className="cursor-pointer">
                    <button
                        onClick={handleClose}
                        className="absolute top-2 right-6 text-2xl text-black-500 hover:text-black-700"
                    >
                        &times;
                    </button>
                    <Image
                        src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/business-marketing-ads-design-template-afb4e2b26a7aff84d093e38cacde3e20_screen.jpg?ts=1618959538" // Update with your image path
                        alt="Advertisement"
                        width={600} // Adjust width and height if needed
                        height={500}
                        className="w-full h-auto"
                        onClick={handleImageClick}
                    />
                </div>
            </div>
        </div>
    );
};

export default AdPopup;
