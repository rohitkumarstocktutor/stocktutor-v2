import React from "react";
import "@fontsource/alfa-slab-one";
import TabComponent from "../Components/VirtualTradingTabs";
import Image from "next/image";
import FaqSection from "../Components/Faq/page";
import styles from "./page.module.css";
import Link from "next/link";
import StockMarket from "../Components/TopGainerTopLooser";

function Page() {
  return (
    <>
      <title>
        Virtual Trading - StockTutor | Practice Stock Trading Risk-Free
      </title>
      <link
        rel="canonical"
        href="https://stocktutor.com/virtual-trading"
        key="canonical"
      />
      <meta
        name="description"
        content="Experience risk-free stock trading with StockTutor Virtual Trading platform. Hone your trading skills and strategies in a realistic, simulated environment."
      ></meta>
      
      <div className="min-h-screen pt-6 md:pt-4 lg:pt-8">
        <div
          className={`${styles.animatedh1} flex flex-col max-w-[100%] xs:max-w-[100%] sm:max-w-[90%] m-auto justify-center items-center h-[100vh] px-4`}
        >
          <h3
            className="uppercase max-w-[80%] xs:max-w-[100%] sm:max-w-[80%] md:max-w-[80%] lg:max-w-[70%] text-4xl xs:text-5xl sm:text-5xl md:text-6xl lg:text-6xl text-center text-white "
            style={{ fontFamily: "alfa slab one" }}
          >
            All in One <span className="text-[#FFCB42]">Charting</span> and{" "}
            <span className="text-[#FFCB42]">Trade Analysis</span> platform
          </h3>
          <p className="max-w-[100%] xs:max-w-[100%] sm:max-w-[80%] md:max-w-[70%] lg:max-w-[50%] text-center text-gray-300 mt-8 text-base sm:text-lg md:text-xl">
            Stock Tutor helps you to enter the stock market and become a
            profitable trader/investor by providing advanced charting tools,
            paper trading features, and analysis of your trades.
          </p>
          <Link
            href="https://virtual-trading.stocktutor.in"
            passHref
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 sm:p-4 w-[250px] xs:w-[250px] sm:w-[250px] flex items-center justify-center rounded-xl mt-8 sm:mt-10 bg-[#ffcb42] text-[#01233C] font-bold font-poppins text-[14px] xs:text-[14px]"
          >
            Go to Trading Platform
          </Link>
        </div>
        <StockMarket />
        <TabComponent />

        <div className="mt-20 flex flex-col lg:flex-row space-y-10 lg:space-y-0 lg:space-x-10 justify-center bg-white p-8 lg:p-20 mb-20">
          <div className="max-w-full lg:max-w-lg text-justify">
            <h3
              className="text-3xl sm:text-4xl text-[#01233C]"
              style={{ fontFamily: "alfa slab one" }}
            >
              Benefits it Offers
            </h3>
            <p className="text-gray-500 text-base sm:text-md mb-6">
              Get all the advanced charting tools and information at one place
              to ease your trading experience.
            </p>

            <span className="text-[#01233C] text-lg sm:text-xl font-bold">
              Multiple Timeframes
            </span>
            <p className="text-gray-500 text-base sm:text-md mb-6">
              All major timeframes ranging from 1min to 1month at your
              fingertips.
            </p>

            <span className="text-[#01233C] text-lg sm:text-xl font-bold">
              80+ Technical Indicators
            </span>
            <p className="text-gray-500 text-base sm:text-md mb-6">
              Volume, RSI, MACD, Bollinger Bands and a lot more. And guess what?
              No limit on the number of indicators you can use together.
            </p>

            <span className="text-[#01233C] text-lg sm:text-xl font-bold">
              Analysis Tools
            </span>
            <p className="text-gray-500 text-base sm:text-md">
              Traders need to analyze market trends, and we&apos;ve got you
              covered with a suite of powerful tools. From trend lines and
              Fibonacci retracement to text annotations and brushes, explore a
              range of options to refine your analysis and strategy.
            </p>
          </div>

          {/* Image Section */}
          <div className="w-full lg:w-[600px]">
            <Image
              src="/vt.png"
              alt="Virtual Trading"
              layout="responsive"
              height={1080}
              width={1920}
              className="rounded-lg"
            />
          </div>
        </div>

        {/* FAQ Section */}
        <FaqSection />
      </div>
    </>
  );
}

export default Page;
