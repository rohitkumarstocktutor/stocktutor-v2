import React from 'react';

const StatsSection: React.FC = () => {
  return (
    <div className="flex justify-center px-4 py-10 md:py-16 ">
      <div className="flex flex-col md:flex-row justify-around items-center text-white w-full max-w-4xl border-4 border-gray-700 rounded-lg">
        <div className="flex flex-col items-center text-center p-4 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold">200K+</h2>
          <p className="text-xs md:text-sm mt-2">Strong Learners Community</p>
        </div>
        
        <div className="hidden md:block h-16 w-1 rounded-2xl bg-gray-700 mx-4" />

        <div className="flex flex-col items-center text-center p-4 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold">5000+</h2>
          <p className="text-xs md:text-sm mt-2">Live Classes Delivered</p>
        </div>

        <div className="hidden md:block h-16 w-1 rounded-2xl bg-gray-700 mx-4" />

        <div className="flex flex-col items-center text-center p-4 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold">4.7<span className="text-lg md:text-xl">/ 5</span></h2>
          <p className="text-xs md:text-sm mt-2">Average Student Rating</p>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
