import React from "react";
import "@fontsource/alfa-slab-one";
import Image from "next/image";

const CareersOpportunity: React.FC = () => {
    return (
        <div className="pt-10">
            <h2
                className="text-4xl md:text-6xl lg:text-8xl text-center mt-4 text-white"
                style={{ fontFamily: 'Alfa Slab One', opacity: '25%' }}
            >
                CAREER OPPORTUNITY
            </h2>
            <div className="flex flex-col md:flex-row justify-center items-start p-6 md:p-12">
                {/* Left Section: Target Roles */}
                <div className="md:w-1/2 w-full p-6 rounded-lg mb-6 md:mb-0">
                    <h2 
                      className="text-2xl lg:text-4xl text-yellow-400 mb-8"
                      style={{ fontFamily: 'Alfa Slab One' }}
                    >
                        Target Roles
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 lg:gap-12 ">
                        {/* Role Cards */}
                        {[
                            { role: "Stock Analyst", salary: "INR 3 - 6 LPA" },
                            { role: "Equity Research Analyst", salary: "INR 2.5 - 5 LPA" },
                            { role: "Risk Manager", salary: "INR 4 - 9 LPA" },
                            { role: "Financial Planner", salary: "INR 3 - 6 LPA" },
                            { role: "Options Strategist", salary: "INR 3.5 - 7 LPA" },
                            { role: "Portfolio Manager", salary: "INR 5 - 12 LPA" },
                        ].map((item, index) => (
                            <div key={index} className="flex items-center space-x-4 ">
                                <span className="text-yellow-400 text-3xl">📘</span>
                                <div>
                                    <h3 className="text-sm md:text-lg lg:text-xl font-semibold text-gray-200">{item.role}</h3>
                                    <p className="text-gray-400">Salary: {item.salary}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Section: Salary Growth Graph */}
                <div className="md:w-1/2 w-full flex justify-center items-center">
                    <div className="w-full h-auto rounded-lg p-6">
                        {/* <h2 
                          className="text-2xl lg:text-4xl text-yellow-400 mb-8"
                          style={{ fontFamily: 'Alfa Slab One' }}
                        >
                            Salary Growth
                        </h2> */}
                        <div className="flex justify-center">
                            <Image
                                src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/new_updateimg/tutorsanimation.gif"
                                alt="Salary Growth Graph"
                                className="w-[90%] h-auto object-contain rounded-lg shadow-lg"
                                height={500}
                                width={500}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CareersOpportunity;
