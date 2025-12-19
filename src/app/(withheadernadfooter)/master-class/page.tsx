"use client"
import React, { useEffect, useState, useRef } from "react";
import "@fontsource/alfa-slab-one";
import "@fontsource/poppins";
import styles from "./page.module.css";
import MasterclassCurriculum from "../Components/Curriculum/page";
import Tickertape from "../Components/Ticker";
import Testimonials from "../Components/Testimonials/Testimonials";
import { getMasterClass } from "../../services/masterclass.service";
import BookingForm from "../Components/Form/BookingForm";
import CareersOpportunity from "../Components/CareersOpportunity";
import TutorsIntroVideo from "../Components/TutorsIntro/VideoSection/OfferingSection";
import Swal from "sweetalert2";
import { MasterClassFormLeads } from "@/app/services/masterclassForm.service";
import { toastError, toastSuccess } from "@/app/utils/utils";
import Tornpaper from "../Components/Tornpaper/TornTestimonial";
import { Metadata } from "next";

function Page() {
  const [masterClassData, setMasterClassData] = useState<any>();
  const [showPopup, setShowPopup] = useState(false); // State to toggle popup
  const [UserName, setUserName] = useState("");
  const [UserPhone, setUserPhone] = useState("");
  const [isBrochureDownload, setIsBrochureDownload] = useState(false); // New state to handle brochure download

  const handelSubmit = async (e: any) => {
    e.preventDefault();
    try {
      if (!UserName || !UserPhone) {
        return toastError("Please Enter Required Details");
      }
      const payload = {
        name: UserName,
        phone: UserPhone,
      };

      const response = await MasterClassFormLeads(payload);

      if (response.data.status === false) {
        return toastError(response.data.message);
      }
      if (!/^\d{10}$/.test(UserPhone)) {
        return toastError("Please Enter a Valid 10-digit Phone Number");
      }
      if (response.data.status === true) {
        Swal.fire({
          title: "Success",
          text: "You have successfully enrolled!",
          icon: "success",
        });
        setShowPopup(false); // Close popup after success

        // If this was for brochure download, initiate the download
        if (isBrochureDownload) {
          downloadBrochure();
        }
      } else {
        throw new Error("Failed to submit form");
      }
      setUserName("");
      setUserPhone("");
    } catch (error) {
      toastError("Please try again later");
    }
  };

  const popupRef = useRef<HTMLDivElement>(null);

  const fetchData = async () => {
    try {
      const response = await getMasterClass("AUTHORIZED");
      setMasterClassData(response.data.data.session);
    } catch (error) {
      console.error("Error fetching masterclass data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Function to download the brochure after form submission
  const downloadBrochure = () => {
    const url = "https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/Brochure+.pdf";
    const a = document.createElement("a");
    a.href = url;
    a.target = '_blank'; // This will open the brochure in a new tab
    a.download = 'brochure.pdf'; // Optional: this forces the file to be downloaded
    a.click();
  };

  const handleEnrollNow = () => {
    setShowPopup(true);
    setIsBrochureDownload(false); // Reset brochure download flag
  };

  // Handle the brochure button click
  const handleDownloadBrochure = () => {
    setShowPopup(true);
    setIsBrochureDownload(true); // Set flag for brochure download after form submission
  };

  const handleOutsideClick = (e: MouseEvent) => {
    if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
      setShowPopup(false);
    }
  };

  useEffect(() => {
    if (showPopup) {
      document.addEventListener("mousedown", handleOutsideClick);
    } else {
      document.removeEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [showPopup]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
     
      if (e.key === "Enter") {
        e.preventDefault();
        handelSubmit(e); 
      }
    };

  return (
    <>
      <title>Master Class - StockTutor | Expert Stock Market Education</title>

      <link
        rel="canonical"
        href="https://stocktutor.com/master-class"
        key="canonical"
      />

      <meta name="description" content="Enroll in StockTutor's Master Class to gain expert knowledge in stock market investing. Learn from industry leaders and enhance your trading skills with our comprehensive courses."></meta>

      <div>
        <div className={styles.main}>
          <div className={styles.contentbox}>
            <div className={styles.animationLeftToRight}>
              <h1 className={styles.heading}>
                <span style={{ color: "#ffcb42" }}>Bse Certified</span> live mentorship program
              </h1>
              <p className={styles.paragraph}>
                Join StockTutor&apos;s Live Mentorship to elevate your financial knowledge with expert-led sessions on stock market fundamentals and advanced strategies.
              </p>
              <div className={styles.enrollbtndiv}>
                <button className={styles.enrollbtn} onClick={handleEnrollNow}>
                  Enroll Now
                </button>
                <button className={styles.enrollbtn} onClick={handleDownloadBrochure}>
                  Brochure
                </button>
              </div>
              <div className="flex flex-wrap justify-between items-center">
                <div className="w-full sm:w-[150px] h-[150px] flex flex-col items-start rounded-xl border-2 border-[#4DE2D9] p-4 justify-center text-white m-2">
                  <span className="text-2xl font-bold text-[#4DE2D9]">20k+</span>
                  <span>Students enrolled in previous batch</span>
                </div>
                <div className="w-full sm:w-[150px] h-[150px] flex flex-col items-start rounded-xl border-2 border-[#33C878] p-4 justify-center text-white m-2">
                  <span className="text-2xl font-bold text-[#33C878]">18k+</span>
                  <span>Students made profit of at least 1 lac</span>
                </div>
                <div className="w-full sm:w-[150px] h-[150px] flex flex-col items-start rounded-xl border-2 border-[#DF6EF2] p-4 justify-center text-white m-2">
                  <span className="text-2xl font-bold text-[#DF6EF2]">8+</span>
                  <span>Faculties will teach smart ways to make money</span>
                </div>
              </div>

            </div>
          </div>

          {showPopup && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div className="bg-white rounded-lg p-6 shadow-lg w-11/12 md:w-1/3 relative" ref={popupRef}>
                <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700" onClick={() => setShowPopup(false)}>
                  &times;
                </button>

                <h2 className="text-xl font-semibold mb-4" style={{ fontFamily: "alfa slab one" }}>
                  Enroll in Masterclass
                </h2>
                <form onSubmit={handelSubmit} onKeyDown={handleKeyDown} >

                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
                    <input
                      type="text"
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Mobile</label>
                    <input
                      type="tel"
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                      required
                    />
                  </div>

                  <button type="submit" className="w-full bg-yellow-400 text-white p-2 rounded-lg hover:bg-yellow-200">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          )}

          <div className={styles.clipbox}>
            <div className={styles.myvideo}>
              <iframe
                src="/video.webp"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className={styles.animationRightToLeft}>
              <p>
                Date- <span>25 Oct</span>
              </p>
              <p>
                PERIOD- <span>3 Months</span>
              </p>
              <p>
                MODE- <span>Hybrid</span>
              </p>
            </div>
          </div>
        </div>

        <MasterclassCurriculum />
        <Tornpaper />
        <Tickertape />
        <TutorsIntroVideo />
        <Testimonials />
        <CareersOpportunity />
        <BookingForm />
      </div>
    </>
  );
}

export default Page;
