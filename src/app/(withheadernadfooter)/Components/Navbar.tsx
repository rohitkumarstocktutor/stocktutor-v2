
"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import "@fontsource/poppins";
import { FaBars } from "react-icons/fa";
import { useSession, signOut } from "next-auth/react";
import { getSingleUserData } from "../../services/user.service";
import { toastError } from "@/app/utils/utils";
import Swal from "sweetalert2";
import { StocksTickerTape } from "./TickerTape/Ticker";

const Navbar: React.FC = () => {
  const { data: session } = useSession();
  const [bgColor, setBgColor] = useState("bg-transparent");
  const [textColor, setTextColor] = useState("text-gray-300");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [userDetails, setUserDetails] = useState<any>();

  const drawerRef = useRef<HTMLDivElement>(null);
  const logout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, logout",
    }).then((result) => {
      if (result.isConfirmed) {
        signOut({ redirect: false });
        Swal.fire("Logged Out!", "You have been logged out.", "success");
      }
    });
  };

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setBgColor("bg-[#011422] shadow-md");
      setTextColor("text-gray-100");
    } else {
      setBgColor("bg-transparent");
      setTextColor("text-gray-300");
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await getSingleUserData();
        setUserDetails(response.data);
      } catch (error) {
        toastError("Something Went Wrong. Try Again.");
      }
    };

    if (session) {
      fetchUserData();
    }

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [session]);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      drawerRef.current &&
      !drawerRef.current.contains(event.target as Node)
    ) {
      closeDrawer();
    }
  };

  useEffect(() => {
    if (isDrawerOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDrawerOpen]);

  return (
    <>
      <nav
        className={`fixed w-full z-50 top-0 transition-color duration-300 ${bgColor}`}
      >
        <div className="hidden md:block lg:block">
          <StocksTickerTape bgColor={bgColor} />
        </div>
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between h-16 ${textColor}`}>
            <div className="flex items-center md:hidden">
              <button onClick={toggleDrawer} className="text-white">
                {isDrawerOpen ? "" : <FaBars size={24} />}
              </button>
            </div>

            {isDrawerOpen && (
              <div className="flex-shrink-0 flex items-center hidden xs:hidden sm:hidden md:flex lg:flex">
                <Link href="/">
                  {/* <Image priority width={100} height={100} src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/logo.png" className="w-36 h-9 lg:w-40 lg:h-10 md:w-32 md:h-8" alt="Logo" /> */}
                </Link>
              </div>
            )}

            {!isDrawerOpen && (
              <div className="flex-shrink-0 items-center flex xs:flex sm:flex md:flex lg:flex">
                <Link href="/">
                  <Image
                    width={100}
                    height={100}
                    src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/logo.png"
                    className="h-[2.25rem] w-full rounded-md"
                    alt="Logo"
                    priority
                  />

                </Link>
              </div>
            )}

            {/* Navigation Links */}
            <div className="hidden md:flex space-x-4 items-center justify-between max-w-[100%]">
              <div className="hidden md:flex space-x-4 items-center justify-start ml-auto">
                <Link
                  href="/all-courses"
                  className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
                >
                  Courses
                </Link>
                <Link
                  href="/master-class"
                  className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
                >
                  Live Masterclass
                </Link>
                <Link
                  href="/virtual-trading"
                  className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
                >
                  Virtual Trading
                </Link>
                <Link
                  href="/blogs"
                  className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
                >
                  Blogs
                </Link>
                <Link
                  href="/about-us"
                  className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
                >
                  About Us
                </Link>
              </div>
            </div>

            {/* User Section (Logout/Dashboard buttons after login) */}
            <div className="flex items-center space-x-4">
              {session?.user ? (
                <>
                  <div
                    onClick={toggleDrawer}
                    className="border-2 border-gray-500 p-1 rounded-full"
                  >
                    <Image
                      src={userDetails?.data?.image}
                      alt="userLogo"
                      className="rounded-full bottom-2 border-gray-500 cursor-pointer"
                      height={20}
                      width={40}
                      priority
                    />
                  </div>
                </>
              ) : (
                <div>
                  <Link
                    href="/Signin"
                    className="bg-[#ffcb42] text-[#011422] px-4 py-2 rounded-md text-sm font-medium  md:block"
                  >
                    Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Drawer for mobile view */}
      <div
        ref={drawerRef}
        className={`fixed top-0 left-0 h-[100vh] z-[999999999999] bg-[#011422]  pt-4 w-64 transform ${isDrawerOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out`}
      >
        <div className="flex flex-col p-4 space-y-4 text-white justify-between h-full">
          <div className="flex flex-col space-y-4 text-white">
            <Link href="/" onClick={toggleDrawer}>
              <Image
                width={100}
                height={100}
                src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/logo.png"
                className="w-36 h-9 lg:w-40 lg:h-10 md:w-32 md:h-8 sm:w-32 sm:h-9 xs:w-24 xs:h-12"
                alt="Logo"
              />
            </Link>
            <Link
              href="/all-courses"
              className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
              onClick={toggleDrawer}
            >
              Courses
            </Link>
            <Link
              href="/master-class"
              className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
              onClick={toggleDrawer}
            >
              Live Masterclass
            </Link>
            <Link
              href="/virtual-trading"
              className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
              onClick={toggleDrawer}
            >
              Virtual Trading
            </Link>
            <Link
              href="/blogs"
              className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
              onClick={toggleDrawer}
            >
              Blog
            </Link>
            <Link
              href="/about-us"
              className="hover:text-yellow-400 px-3 py-2 rounded-md text-lg font-medium"
              onClick={toggleDrawer}
            >
              About Us
            </Link>
          </div>

          {session?.user ? (
            <div className="absolute bottom-3">
              <button
                onClick={() => {
                  logout();
                  toggleDrawer();
                }}
                className="bg-red-600 text-white w-56 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/Signin">
              <button
                className="bg-blue-600 text-white w-56 py-2 rounded-md text-sm font-medium "
                onClick={toggleDrawer}
              >
                Login
              </button>
            </Link>
          )}
        </div>
      </div>

      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-48 bg-black opacity-50"
          onClick={toggleDrawer}
        />
      )}
    </>
  );
};

export default Navbar;
