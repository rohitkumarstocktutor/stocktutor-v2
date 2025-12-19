import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';
import { sendOTPemail } from '../services/user.service';
import Swal from 'sweetalert2';

interface ForgotPasswordPopupProps {
  onClose: () => void;
  onNext: (email: string) => void;
  onEmailSubmit: (email: string) => void; 
}

const ForgotPasswordPopup: React.FC<ForgotPasswordPopupProps> = ({ onClose, onNext , onEmailSubmit,}) => {
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleNext = async () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    } else if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    setError('');
    onEmailSubmit(email);
    
    try {
      await sendOTPemail({ email, type: 'registration' }); 
      Swal.fire({
        icon: 'success',
        title: 'OTP Sent',
        text: 'An OTP has been sent to your email address. Please check your inbox.',
      }).then(() => {
        onNext(email); 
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

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center w-full max-w-md mx-4">
        <h3 className="text-xl font-semibold text-white mb-6">Forgot Password</h3>
        <TextField
          required
          label="Email Address"
          variant="filled"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
            Send OTP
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

export default ForgotPasswordPopup;
