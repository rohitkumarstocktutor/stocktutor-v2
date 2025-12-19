"use client";
import React, { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css"; // Include SweetAlert CSS
import { sebiralead } from "@/app/services/sebiralead.service"; // Import saveLead service

interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const Popup: React.FC<PopupProps> = ({ isOpen, onClose }) => {
  const [showPopup, setShowPopup] = useState(false); // Control visibility of the popup
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const popupRef = useRef<HTMLDivElement | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await sebiralead(name, email, number);

      if (response.success) {
        Swal.fire({
          icon: "success",
          title: "Form Submitted",
          text: "You will be redirected to our Telegram channel shortly.",
          timer: 1000,
          willClose: () => {
            window.location.href = "https://t.me/SEBI_Registered_RA_StockTutor";
          },
        });

        setName("");
        setEmail("");
        setNumber("");
        onClose();
      } else {
        throw new Error(response.message);
      }
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: error.message || "There was an issue submitting your information. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
      onClose();
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isOpen) {
        setShowPopup(true);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (showPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPopup]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
     
      if (e.key === "Enter") {
        e.preventDefault();
        handleSubmit(e); 
      }
    };

  return (
    <>
      {isOpen && (
        <div
          className={`fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 transition-opacity duration-300 ${showPopup ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <div
            ref={popupRef}
            className={`relative bg-white w-full max-w-md mx-auto p-6 rounded-lg shadow-lg transition-transform duration-300 transform ${showPopup ? 'translate-y-0' : '-translate-y-10'}`}
          >
            <button
              className="absolute top-2 right-3 text-gray-400 hover:text-gray-600 text-2xl"
              onClick={onClose}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold text-center mb-4">
              Join the Channel Now
            </h2>
            <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} >
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="number" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="number"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 px-4 bg-blue-400 text-white rounded-md hover:bg-blue-500 transition duration-300"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Get the Link'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Popup;
