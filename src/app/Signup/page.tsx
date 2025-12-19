"use client";
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { registerUser, sendOTPemail } from '../services/user.service';
import OtpVerificationPopup from './OtpVerificationPopup';
import { BiShow, BiHide } from 'react-icons/bi';
import Swal from 'sweetalert2';
import Image from 'next/image';

const LoginPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);  // Change to toggle on click
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);  // Change to toggle on click

  const handleSignUpClick = async () => {
    if (!fullName || !emailAddress || !password || !confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please fill out all fields.',
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Password and Confirm Password should be the same!',
      });
      return;
    }

    const userData = {
      name: fullName,
      email: emailAddress,
      password: password,
    };

    try {
      const response = await registerUser(userData);

      if (!response?.data?.success) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: response?.data?.message || 'Failed to register. Please try again.',
        });
        return;
      }

      await sendOTPemail({ email: emailAddress, type: 'registration' });
      setShowPopup(true);
      Swal.fire({
        icon: 'success',
        title: 'Account created successfully!',
        text: response?.data?.message || 'Please verify your email.',
      });
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'User already exists. Try with another Email';
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errorMessage,
      });
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const handleOtpVerification = (otp: string) => {
    setShowPopup(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter") {
      handleSignUpClick();
    }
  };

  return (
    <div
      className="bg-cover bg-center w-screen h-screen flex items-center justify-start"
      style={{
        backgroundImage: 'url("/hero.png")',
      }}
    >
      <div className="flex flex-col items-center gap-1 p-8 sm:p-8 md:p-10 lg:p-8 w-full max-w-md ml-0 md:ml-[10%] lg:ml-[10%]">
        <Link href="/">
          <Image
            src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/logo.png"
            alt=""
            height={1080}
            width={1920}
            className="h-10 w-auto"
          />
        </Link>

        <p className="font-alfa-slab-one text-xl text-center text-white max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
          You are 1 step away to achieve your{' '}
          <span className="text-yellow-400">financial freedom</span>
        </p>

        <Box
          component="form"
          sx={{
            '& > :not(style)': { m: 0 },
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            alignItems: 'flex-start',
            gap: '16px'
          }}
          noValidate
          autoComplete="off"
        >
          <TextField
            className="w-full bg-black bg-opacity-70 rounded-md mb-2"
            label="Full Name"
            variant="filled"
            value={fullName}
            autoComplete="off"
            onChange={(e) => setFullName(e.target.value)}
            InputProps={{
              style: {
                color: 'white',
              },
            }}
            InputLabelProps={{
              style: {
                color: 'rgba(255, 255, 255, 0.7)',
              },
            }}
          />
          <TextField
            className="w-full bg-black bg-opacity-70 rounded-md mb-2"
            label="Email Address"
            variant="filled"
            type="email"
            value={emailAddress}
            name='email'
            autoComplete="new-email"
            onChange={(e) => setEmailAddress(e.target.value.toLowerCase())}
            InputProps={{
              style: {
                color: 'white',
              },
            }}
            InputLabelProps={{
              style: {
                color: 'rgba(255, 255, 255, 0.7)',
              },
            }}
          />
          <div className="relative w-full mb-2">
            <TextField
              className="w-full bg-black bg-opacity-70 rounded-md"
              label="Create Password"
              type={showPassword ? 'text' : 'password'} // Update here for password toggle
              variant="filled"
              value={password}
              name={password}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                style: {
                  color: 'white',
                },
              }}
              InputLabelProps={{
                style: {
                  color: 'rgba(255, 255, 255, 0.7)',
                },
              }}
            />
            <span
              className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer text-white"
              onClick={() => setShowPassword(!showPassword)} // Toggle on click
            >
              {showPassword ? <BiHide /> : <BiShow />}
            </span>
          </div>

          <div className="relative w-full mb-2">
            <TextField
              className="w-full bg-black bg-opacity-70 rounded-md"
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'} // Update here for confirm password toggle
              variant="filled"
              value={confirmPassword}
              name="confirm-password"
              autoComplete="new-password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              InputProps={{
                style: {
                  color: 'white',
                },
              }}
              InputLabelProps={{
                style: {
                  color: 'rgba(255, 255, 255, 0.7)',
                },
              }}
            />
            <span
              className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer text-white"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)} // Toggle on click
            >
              {showConfirmPassword ? <BiHide /> : <BiShow />}
            </span>
          </div>
        </Box>
        <Button
          className="w-full py-2 mt-4 bg-yellow-400 text-black"
          variant="contained"
          onClick={handleSignUpClick}
        >
          Sign up
        </Button>
        <p className="text-white text-sm mt-4">
          Already have an account?{' '}
          <Link href="/Signin">
            <span className="text-yellow-400">Sign in</span>
          </Link>
        </p>
      </div>

      {showPopup && (
        <OtpVerificationPopup
          UserEmail={emailAddress}
          onClose={handleClosePopup}
          onNext={handleOtpVerification}
          onResendOtp={() => {
            /* Add OTP resend logic here */
          }}
        />
      )}
    </div>
  );
};

export default LoginPage;
