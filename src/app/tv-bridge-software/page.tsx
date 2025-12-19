import React from 'react';
import '@fontsource/alfa-slab-one';

const TVBridgeSoftwarePage: React.FC = () => {
  return (
    <div className="flex h-[100vh] bg-[#01233c] flex-col justify-center items-center p-4 md:p-8 lg:p-12 space-y-6">
      {/* Logo */}
      <img
        src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/logo.png" // Update with your actual logo path
        alt="Stocktutor Logo"
        className="w-full h-20 md:w-fit md:h-20" // Adjust the size as needed
      />

      {/* Heading */}
      <h1
        className="text-2xl text-white opacity-[25%] md:text-4xl text-center"
        style={{ fontFamily: 'alfa slab one' }}
      >
        TV Bridge Software | Vikram Kashikar | Stocktutor
      </h1>

      {/* Key points section */}
      <div className="text-base md:text-lg text-left text-white">
        <p className="mb-4">There are 3 important parts:</p>
        <ol className="list-decimal space-y-2 text-left">
          <li>Entering credentials and starting TV Bridge</li>
          <li>Adding a strategy to chart on TradingView</li>
          <li>Deploying an alert</li>
        </ol>
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <a
          href="https://docs.google.com/document/d/1ZFO0_yyC1eUbWTVgfkWD-B8-t5aoBuBz/edit"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full md:w-auto text-center"
        >
          TV BRIDGE PROCESS FLOW (Setup Document)
        </a>
        <a
          href="https://docs.google.com/document/d/1nVrXfg90JHgi7FlHzYBueF2YLbK0zmiV0NIOLFYgIQA/edit"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full md:w-auto text-center"
        >
          Video Tutorial for Setup
        </a>
      </div>
    </div>
  );
};

export default TVBridgeSoftwarePage;
