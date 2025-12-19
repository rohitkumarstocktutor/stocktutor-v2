'use client';
import React, { useState } from 'react';
import { Button, TextField } from '@mui/material';
import { sendOTPemail, verifyOTPemail } from '../services/user.service'; 
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';

interface OtpVerificationPopupProps {
  onClose: () => void;
  onNext: (otp: string) => void;
  onResendOtp: () => void;
  UserEmail: string;
}

const OtpVerificationPopup: React.FC<OtpVerificationPopupProps> = ({
  onClose,
  onNext,
  onResendOtp,
  UserEmail
}) => {
  const [otp, setOtp] = useState<string>('');
  const [email] = useState(UserEmail);
  const navigator = useRouter();

  const handleVerifyOTP = async () => {
    if (otp.length !== 4) {
      Swal.fire({
        icon: 'warning',
        title: 'Incorrect Length',
        text: 'OTP should be 4 digits!',
      });
      return;
    }

    try {
      const verifyResponse = await verifyOTPemail({ otp, email, type: 'registration' });
      const message = verifyResponse?.data?.message;
      const success = verifyResponse?.data?.success;

      if (success) {
        Swal.fire({
          icon: 'success',
          title: 'OTP Verified',
          text: message,
        }).then(() => {
          navigator.push('/');
          localStorage.removeItem('temp_data');
        });
      } else {
        // If the verification failed but the response was successful
        Swal.fire({
          icon: 'error',
          title: 'Verification Failed',
          text: message, // Show the error message from the response
        });
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'Something went wrong, please try again!';
      Swal.fire({
        icon: 'error',
        title: 'Verification Failed',
        text: errorMessage,
      });
    }
  };

  const handleResendOtp = async () => {
    try {
      await sendOTPemail({ email, type: 'registration' }); // API call to send OTP
      Swal.fire({
        icon: 'success',
        title: 'OTP Sent',
        text: 'An OTP has been sent to your email address. Please check your inbox.',
      });
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'Something went wrong. Please try again.';
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errorMessage,
      });
    }
  };

  const handleClosePopup = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Closing will cancel the OTP verification process.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, close it!',
      cancelButtonText: 'No, keep it',
    }).then((result) => {
      if (result.isConfirmed) {
        onClose();
      }
    });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center w-full max-w-md mx-4">
        <h3 className="text-xl font-semibold text-white mb-6">Enter OTP</h3>
        <TextField
          required
          label="OTP"
          variant="filled"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          fullWidth
          InputProps={{
            style: { backgroundColor: 'white' }, // Make the background white permanently
          }}
        />
        <div className="mt-6 space-y-4">
          <Button
            variant="contained"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-500 font-bold py-2 rounded"
            onClick={handleVerifyOTP}
          >
            Verify OTP
          </Button>
          <Button
            variant="text"
            className="w-full text-white underline"
            onClick={handleResendOtp}
          >
            Resend OTP
          </Button>
          <Button
            variant="text"
            className="w-full text-white underline"
            onClick={handleClosePopup}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OtpVerificationPopup;
