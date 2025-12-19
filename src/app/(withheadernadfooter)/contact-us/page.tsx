"use client";
import React, { useEffect, useState } from "react";
import ContactInfo from "../Components/Contactdetails";
import { saveUserMessage } from "../../services/contatctus.service";
import { toastError, toastSuccess } from "@/app/utils/utils";
import "@fontsource/alfa-slab-one";

export default function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [bootcampName, setBootcampName] = useState("");
  const [facultyName, setFacultyName] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  interface Data {
    _id: string;
    name: string;
  }
  const [result, setresult] = useState<Data[]>([]);

  useEffect(() => {
    const fetchTutors = async () => {
      try {
        const response = await fetch(
          "https://api.stocktutor.live/tutor/getAllTutors"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();

        // Check if the result is an array directly or nested in a data property
        const tutorsArray = Array.isArray(result) ? result : result.data;

        if (Array.isArray(tutorsArray)) {
          setresult(tutorsArray);
        } else {
          console.error("Unexpected response format:", result);
        }
      } catch (error) {
        console.error("Error fetching tutors:", error);
      }
    };

    fetchTutors();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    try {
      let obj = {
        name,
        email,
        phone,
        message,
        bootcampName,
        facultyName,
        paymentDate,
      };

      // Check if required fields are filled (excluding message)
      if (!name || !email || !phone || !message || !bootcampName || !facultyName || !paymentDate) {
        toastError("Please fill all required fields!");
        return;
      }

      // Validate the phone number
      if (phone?.length !== 10) {
        toastError("Phone number should be 10 digits!");
        return;
      }

      // Validate the email format
      if (!emailRegex.test(email)) {
        toastError("Please enter a valid email address!");
        return;
      }

      // Proceed to submit the form
      const response = await saveUserMessage(obj);
      if (response?.data?.message) {
        toastSuccess(response?.data?.message);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setBootcampName("");
        setFacultyName("");
        setPaymentDate("");
      }
    } catch (error) {
      console.log(error, "error in submit message..");
      toastError("Something went wrong! Please try again.");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="min-h-screen pt-[120px] p-4 sm:p-6 md:p-10 lg:p-20">
        <h3
          className="text-center mb-6 sm:mb-8 text-3xl sm:text-4xl md:text-6xl lg:text-8xl text-white opacity-[25%] mt-2 md:mt-16 lg:mt-16"
          style={{ fontFamily: "alfa slab one" }}
        >
          Contact Us
        </h3>

        <div className="flex flex-col lg:flex-row items-start justify-between">
          <ContactInfo
            email="support@stocktutor.in"
            phone="+91 73033 14367"
            whatsappPhone="+91 92660 84647"
          />

          <div className="flex items-center justify-center w-full lg:w-1/2 mt-10 lg:mt-0">
            <form
              onSubmit={handleSubmit}
              onKeyDown={handleKeyDown}
              className="p-4 sm:p-6 rounded-lg shadow-xl w-full space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-white text-base sm:text-lg font-medium mb-2"
                    htmlFor="firstName"
                  >
                    Name
                  </label>
                  <input
                    className="w-full px-2 py-2 sm:px-3 sm:py-2 placeholder-gray-400 text-white bg-[#34434d] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    type="text"
                    id="Name"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoCapitalize="words"
                  />
                </div>
                <div>
                  <label
                    className="block text-white text-base sm:text-lg font-medium mb-2"
                    htmlFor="mobile"
                  >
                    Mobile
                  </label>
                  <input
                    className="w-full px-2 py-2 sm:px-3 sm:py-2 placeholder-gray-400 text-white bg-[#34434d] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    type="text"
                    id="mobile"
                    placeholder="Mobile"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/, ""))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-white text-base sm:text-lg font-medium mb-2"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    className="w-full px-2 py-2 sm:px-3 sm:py-2 placeholder-gray-400 text-white bg-[#34434d] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    type="email"
                    id="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    className="block text-white text-base sm:text-lg font-medium mb-2"
                    htmlFor="Bootcamp Name"
                  >
                    Bootcamp Name
                  </label>
                  <input
                    className="w-full px-2 py-2 sm:px-3 sm:py-2 placeholder-gray-400 text-white bg-[#34434d] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    type="text"
                    id="BootcampName"
                    placeholder="Bootcamp Name"
                    value={bootcampName}
                    onChange={(e) => setBootcampName(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-white text-base sm:text-lg font-medium mb-2"
                    htmlFor="facultyName"
                  >
                    Faculty Name
                  </label>
                  <select
                    className="w-full px-2 py-2 sm:px-3 sm:py-2 placeholder-gray-400 text-white bg-[#34434d] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    id="facultyName"
                    value={facultyName}
                    onChange={(e) => setFacultyName(e.target.value)}
                  >
                    <option value="">Select Faculty</option>
                    {result.map((tutor) => (
                      <option key={tutor._id} value={tutor.name}>
                        {tutor.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    className="block text-white text-base sm:text-lg font-medium mb-2"
                    htmlFor="paymentDate"
                  >
                    Payment Date
                  </label>
                  <input
                    className="w-full px-2 py-2 sm:px-3 sm:py-2 placeholder-gray-400 text-white bg-[#34434d] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    type="text"
                    id="paymentDate"
                    placeholder="Payment Date"
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-white text-base sm:text-lg font-medium mb-2"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  className="w-full h-24 px-2 py-2 sm:px-3 sm:py-2 placeholder-gray-400 text-white bg-[#34434d] rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  id="message"
                  placeholder="Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="flex justify-center">
                <button
                  className="w-full px-4 py-2 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
                  type="submit"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* <div className="mt-10">
          <h1
            className="text-xl sm:text-2xl lg:text-4xl text-[#FFCB42]"
            style={{ fontFamily: "alfa slab one" }}
          >
            Our Location
          </h1>
          <div className="w-full mt-4">
            <iframe
              width="100%"
              height="300"
              frameBorder="0"
              scrolling="no"
              marginHeight={0}
              marginWidth={0}
              src="https://maps.google.com/maps?width=100%25&amp;height=300&amp;hl=en&amp;q=Stock%20Tutor,%20Plot-269,%20Phase%20IV,%20Udyog%20Vihar,%20Sector%2018,%20Gurugram,%20Haryana%20122015+()&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              allowFullScreen
            />
          </div>
        </div> */}
      </div>
    </div>
  );
}
