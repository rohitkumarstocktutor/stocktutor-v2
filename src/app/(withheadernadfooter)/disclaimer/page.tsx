import React from "react";
import "@fontsource/alfa-slab-one";
import { Metadata } from "next";

export default function Privacypolicy() {
  return (
    <>
      <div className=" text-white lg:max-w-[80%] md:max-w-[90%] max-w-[95%] mx-auto">
        <div>
          <div>
            <div className="row">
              <div>
                <div>
                  <h2
                    style={{
                      fontFamily: "alfa slab one",
                    }}
                    className="text-[#FFCB42] lg:text-3xl md:text-2xl text-xl text-center pt-20 md:pt-40 lg:pt-40"
                  >
                    Disclaimer
                  </h2>
                </div>
              </div>
            </div>

            <div className="row mt-2 text-pretty mb-10 p-4">
              <div>
                <h1 className="lg:text-2xl md:text-xl text-sm text-gray-400 pb-2 font-semibold">
                  Disclaimer
                </h1>
                <p className="text-gray-50 tracking-normal leading-relaxed text-pretty text-justify text-xs md:text-lg lg:text-lg">
                  Stocktutor (Varah Educom Pvt. Ltd.) courses are designed
                  purely for educational purposes, focusing on technical
                  analysis and financial concepts. We do not provide financial
                  or investment advice. Participation in our courses does not
                  guarantee any profits or safeguard against losses in financial
                  markets.
                </p>

                <br />

                <p className="text-gray-50 tracking-normal leading-relaxed text-pretty text-justify text-xs md:text-lg lg:text-lg">
                  Trading and investing in financial markets involve substantial
                  risks, and past performance is not indicative of future
                  results. Any strategies or concepts discussed are for
                  informational purposes only and should not be considered as
                  recommendations or endorsements for specific trades or
                  investments.
                </p>

                <br />

                <p className="text-gray-50 tracking-normal leading-relaxed text-pretty text-justify text-xs md:text-lg lg:text-lg">
                  Stocktutor and its instructors are not liable for any
                  financial decisions, outcomes, or losses incurred as a result
                  of applying the knowledge gained from our courses. Always
                  consult with a certified financial advisor before making any
                  investment decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
