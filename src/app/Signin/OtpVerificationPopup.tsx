import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';
import { verifyOTPemail, sendOTPemail } from '../services/user.service';
import Swal from 'sweetalert2';

interface OtpVerificationPopupProps {
  onClose: () => void;
  onNext: (email: string, otp: string) => void;
  onResendOtp: () => void;
  email: string;
}

const OtpVerificationPopup: React.FC<OtpVerificationPopupProps> = ({
  email,
  onClose,
  onNext,
  onResendOtp,
}) => {
  const [otp, setOtp] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleNext = async () => {
    const otpValue = otp.trim();
    if (!otpValue) {
      setError('Please enter OTP');
      return;
    }
    if (!/^\d{4}$/.test(otpValue)) {
      setError('Please enter a valid 4-digit OTP');
      return;
    }

    setError('');

    try {
      const verification = await verifyOTPemail({ email, otp: otpValue });
      console.log("VERIFICATION", verification);

      if (verification?.data?.success) {
        Swal.fire({
          icon: 'success',
          title: 'OTP Verified',
          text: 'Your OTP has been successfully verified!',
        }).then(() => {
          onNext(email, otpValue);
        });
      } else {
        const alerts = verification?.data?.alerts || [];
        const messages = alerts.join('\n') || 'Invalid OTP. Please try again.';
        Swal.fire({
          icon: 'warning',
          title: 'Verification Failed',
          text: messages,
        });
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'Verification failed. Please try again.';
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errorMessage,
      });
    }
  };

  const handleResendOtp = async () => {
    try {
      await sendOTPemail({ email, type: 'registration' });
      Swal.fire({
        icon: 'info',
        title: 'OTP Resent',
        text: 'A new OTP has been sent to your email address.',
      });
      onResendOtp();
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'Failed to resend OTP. Please try again.';
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errorMessage,
      });
    }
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
          onChange={(e) => {
            const input = e.target.value;
            if (/^\d{0,4}$/.test(input)) {
              setOtp(input);
            }
          }}
          fullWidth
          error={!!error}
          helperText={error}
          InputProps={{
            style: { backgroundColor: 'white' },
          }}
        />
        <div className="mt-6 space-y-4">
          <Button
            variant="contained"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-800 font-bold py-2 rounded"
            onClick={handleNext}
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
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OtpVerificationPopup;
