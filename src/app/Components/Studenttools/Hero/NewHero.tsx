'use client'
import React, { useState, useEffect } from "react";
import "./NewHero.css"; // Custom CSS file

const NewHero = ({title,tutor}:any) => {

  console.log(title ,"title")
 
  // State to trigger re-render for animations
  const [animationTrigger, setAnimationTrigger] = useState(false);

  useEffect(() => {
    // Trigger re-render on mount to restart animations
    setAnimationTrigger(true);
    // Optional: reset after a delay if needed
    return () => setAnimationTrigger(false);
  }, []);

  return (
    <div className={`relative bg-[#01233c] overflow-hidden py-20 ${animationTrigger ? "animate" : ""}`}>
      <div className="max-w-7xl mx-auto text-center">
        <div className="relative z-10 pb-8 bg-[#01233c] sm:pb-16 md:pb-20 lg:w-full lg:pb-28 xl:pb-32 m-auto">
          <main className="mt-10 px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="text-center sm:text-center lg:text-center">
              <h1 className="text-8xl tracking-tight font-extrabold text-[#ffbf00] sm:text-5xl md:text-8xl">
                {title.split("").map((char:any, index:any) =>
                  char === " " ? (
                    <span
                      key={index}
                      className="inline-block w-4" 
                    ></span>
                  ) : (
                    <span
                      key={index}
                      className="inline-block animate-letter"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {char}
                    </span>
                  )
                )}
              </h1>
              <p className="mt-3 text-base text-white sm:mt-5 sm:text-lg sm:max-w-2xl sm:mx-auto md:mt-5 md:text-xl lg:mx-auto animate-fadeInUp delay-600">
                {tutor}
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-center">
                <div className="rounded-lg shadow-white-lg">
                  <a
                    href="#"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-md font-medium rounded-lg text-[#01233c] bg-gradient-to-r from-[#ffbf00] to-[#f9d773] transition-all duration-500 ease-in-out hover:from-[#f9d773] hover:to-[#ffbf00] hover:shadow-white-lg"
                  >
                    Get started
                  </a>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="bg-[#ffbf00] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Features */}
            <div className="text-center">
              <span className="inline-block bg-[#01233c] rounded-full p-3 hover:scale-110 transition-transform duration-300 ease-in-out">
                <svg
                  className="h-6 w-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 9l3 3-3 3m5-6l3 3-3 3M3 3h18M3 21h18"
                  ></path>
                </svg>
              </span>
              <p className="mt-2 text-lg font-medium text-[#01233c]">
                Multiple Brokers
              </p>
            </div>
            <div className="text-center">
              <span className="inline-block bg-[#01233c] rounded-full p-3 hover:scale-110 transition-transform duration-300 ease-in-out">
                <svg
                  className="h-6 w-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12H9m4-4H9m4 8H9m13 4V5a2 2 0 00-2-2H4a2 2 0 00-2 2v16a2 2 0 002 2h16a2 2 0 002-2z"
                  ></path>
                </svg>
              </span>
              <p className="mt-2 text-lg font-medium text-[#01233c]">
                Previous Batch Recordings
              </p>
            </div>
            <div className="text-center">
              <span className="inline-block bg-[#01233c] rounded-full p-3 hover:scale-110 transition-transform duration-300 ease-in-out">
                <svg
                  className="h-6 w-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 11V5a1 1 0 011-1h3M4 8h16M4 12h16M4 16h16M4 20h16"
                  ></path>
                </svg>
              </span>
              <p className="mt-2 text-lg font-medium text-[#01233c]">
                Lifetime Access
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewHero;
