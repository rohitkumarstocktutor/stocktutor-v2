"use client"
import React, { useState, useEffect } from 'react';
import HeroSection from './Components/HeroSection';
import Why from './Components/Why';
import Banner from './Components/Banner';
import Navbar from './Components/Navbar';
import Declaimer from './Components/Declaimer';
import Photo from './Components/ImageBox';
import Screens from './Components/Screens';
import Popup from './Components/Popup'; // Import the Popup component

function Page() {
  const [isOpen, setIsOpen] = useState(false); // State to manage popup visibility

  useEffect(() => {
    // Show popup when the component mounts
    const timer = setTimeout(() => {
      setIsOpen(true); // Set to true after 5 seconds
    }, 1000);

    return () => clearTimeout(timer); // Cleanup the timer
  }, []);

  const handleClosePopup = () => {
    setIsOpen(false); // Function to close the popup
  };

  return (
    <div>
      <Navbar />
      <HeroSection />
      <Why />
      <Photo />
      <Screens />
      <Banner />
      <Declaimer />
      
      {/* Render the Popup component */}
      <Popup isOpen={isOpen} onClose={handleClosePopup} />
    </div>
  );
}

export default Page;
