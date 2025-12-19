"use client";

import React, { useEffect, useState } from "react";
import { fetchGrowwStocks } from "../../../services/groww.service";
import Image from "next/image";

type Stock = {
  company: {
    companyName: string;
    nseScriptCode: string;
    bseScriptCode: string;
    imageUrl: string; // Logo URL from API
  };
  stats: {
    ltp: number;
    dayChange: number;
    dayChangePerc: number;
  };
};

type StocksData = {
  [category: string]: Stock[];
};

export const StocksTickerTape = ({ bgColor }: { bgColor: string }) => {
  const [stocksData, setStocksData] = useState<StocksData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getStocksData = async () => {
      try {
        const data = await fetchGrowwStocks();
        setStocksData(data);
      } catch (error) {
        console.error("Failed to load stock data:", error);
      } finally {
        setLoading(false);
      }
    };

    getStocksData();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-500">Loading...</p>;
  }

  if (!stocksData) {
    return <p className="text-center text-gray-500">No stock data available.</p>;
  }

  const tickerContent = (
    <>
      {Object.keys(stocksData).map((category) =>
        stocksData[category].map((stock, index) => (
          <div
            key={index}
            className="flex items-center space-x-3 px-4 py-2"
          >
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <Image
                src={stock.company.imageUrl}
                alt={`${stock.company.companyName} logo`}
                width={24}
                height={24}
                className="rounded-full"
              />
            </div>
            {/* Stock Short Name */}
            <span className="text-sm font-medium">
              {stock?.company?.nseScriptCode?.toUpperCase()}
            </span>
            {/* Stock Price */}
            <span className="text-sm">
              ₹{stock.stats?.ltp ? stock.stats.ltp.toFixed(2) : "0.00"}
            </span>
            {/* Day Change */}
            <span
              className={`text-sm font-semibold flex items-center ${stock.stats.dayChange > 0
                ? "text-green-500"
                : "text-red-500"
                }`}
            >
              {stock.stats.dayChange > 0 ? (
                <span className="text-green-500 mr-1">↑</span> // Up arrow
              ) : (
                <span className="text-red-500 mr-1">↓</span> // Down arrow
              )}
              {stock.stats.dayChangePerc.toFixed(2)}%
            </span>
          </div>
        ))
      )}
    </>
  );

  return (
    <div className={`transition-color duration-300 text-white ${bgColor}`}>
      {/* Ticker Wrapper */}
      <div className="relative overflow-hidden">
        <div className="flex animate-marquee">
          {/* Duplicate content for smooth infinite loop */}
          {tickerContent}
          {tickerContent} {/* Duplicate to make it seamless */}
        </div>
      </div>
    </div>
  );
};
