"use client";
import React, { useEffect, useState } from 'react';
import { getTopGainerLooser } from '@/app/services/topGainerLooser.service';

interface Company {
  company: {
    isin: string;
    growwContractId: string;
    companyName: string;
    searchId: string;
    nseScriptCode: string;
    companyShortName: string;
    bseScriptCode: string;
    imageUrl: string;
  };
  stats: {
    type: string;
    high: number;
    low: number;
    close: number;
    ltp: number;
    dayChange: number;
    dayChangePerc: number;
  };
}

interface ApiResponse {
  exploreCompanies: {
    STOCKS_IN_NEWS: Company[];
    TOP_LOSERS: Company[];
    TOP_GAINERS: Company[];
  };
}

const StockMarket: React.FC = () => {
  const [topGainers, setTopGainers] = useState<Company[]>([]);
  const [topLosers, setTopLosers] = useState<Company[]>([]);
  const [isFetched, setIsFetched] = useState(false); // Flag to track if the data has been fetched

  useEffect(() => {
    const fetchStocks = async () => {
      if (!isFetched) { // Check if already fetched
        try {
          // Call the service to fetch data
          const response = await getTopGainerLooser();
          
          // Assuming the response format matches ApiResponse
          setTopGainers(response.data.exploreCompanies.TOP_GAINERS);
          setTopLosers(response.data.exploreCompanies.TOP_LOSERS);
          setIsFetched(true); // Set the flag to true after fetching
        } catch (error) {
          console.error('Error fetching stock data:', error);
        }
      }
    };

    fetchStocks();
  }, [isFetched]); // Add isFetched as a dependency

  return (
    <div className="container mx-auto p-6">
      <h2
        className="text-4xl md:text-6xl lg:text-8xl text-center mb-8 text-white"
        style={{ fontFamily: 'alfa slab one', opacity: '25%' }}
      >
        Stock Market Overview
      </h2>

      <div className="flex flex-col mb-8">
        {/* Top Gainers Section */}
        <section className="w-full mb-8">
          <h2 className="text-3xl font-semibold text-green-500 mb-4">Top Gainers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {topGainers.map((stock) => (
              <div key={stock.company.isin} className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform transform hover:scale-105">
                <div className="absolute inset-0 bg-white"></div>
                <div className="p-4 relative z-10 text-left">
                  <img src={stock.company.imageUrl} alt={stock.company.companyName} className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-3 rounded-xl shadow-md" />
                  <h3 className="text-lg font-semibold text-gray-800">{stock.company.companyName}</h3>
                  <p className="text-gray-500">LTP: ₹{stock.stats.ltp.toFixed(2)}</p>
                  <p className={`font-medium ${stock.stats.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    Change: ₹{stock.stats.dayChange.toFixed(2)} ({stock.stats.dayChangePerc.toFixed(2)}%)
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top Losers Section */}
        <section className="w-full">
          <h2 className="text-3xl font-semibold text-red-500 mb-4">Top Losers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {topLosers.map((stock) => (
              <div key={stock.company.isin} className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform transform hover:scale-105">
                <div className="absolute inset-0 bg-white"></div>
                <div className="p-4 relative z-10 text-left">
                  <img src={stock.company.imageUrl} alt={stock.company.companyName} className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-3 rounded-2xl shadow-md" />
                  <h3 className="text-lg font-semibold text-gray-800">{stock.company.companyName}</h3>
                  <p className="text-gray-500">LTP: ₹{stock.stats.ltp.toFixed(2)}</p>
                  <p className={`font-medium ${stock.stats.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    Change: ₹{stock.stats.dayChange.toFixed(2)} ({stock.stats.dayChangePerc.toFixed(2)}%)
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StockMarket;
