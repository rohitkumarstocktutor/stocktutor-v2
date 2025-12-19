import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';
import { changePassword } from '../services/user.service'; 
import Swal from 'sweetalert2';

interface ResetPasswordPopupProps {
  onClose: () => void;
  onReset: (newPassword: string) => void; 
  email: string; 
}

const ResetPasswordPopup: React.FC<ResetPasswordPopupProps> = ({ onClose, onReset, email }) => {
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const password = event.target.value;
    setNewPassword(password);
  };

  const handleReset = async () => {
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');

    try {
      await changePassword({
        email, 
        password: newPassword,
      });
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Your password has been reset successfully!',
      }).then(() => {
        onReset(newPassword);
      });
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 'An error occurred. Please try again.';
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
        <h3 className="text-xl font-semibold text-white mb-6">Reset Password</h3>
        <TextField
          label="New Password"
          variant="filled"
          type="password"
          value={newPassword}
          onChange={handlePasswordChange}
          fullWidth
          InputProps={{
            style: { backgroundColor: 'white' }, 
          }}
        />
        <TextField
          label="Confirm Password"
          variant="filled"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          fullWidth
          InputProps={{
            style: { backgroundColor: 'white' }, 
          }}
          className="mt-4"
        />
        {error && <div className="text-red-500 mt-4">{error}</div>}
        <Button
          variant="contained"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-800 font-bold py-2 mt-6 rounded"
          onClick={handleReset}
        >
          Reset Password
        </Button>
        <Button
          variant="text"
          className="w-full text-white underline mt-2"
          onClick={onClose}
        >
          Close
        </Button>
      </div>
    </div>
  );
};

export default ResetPasswordPopup;
