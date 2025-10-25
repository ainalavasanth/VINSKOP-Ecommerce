import React, { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

const Notification = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-20 right-5 bg-green-500 text-white py-3 px-6 rounded-lg shadow-xl flex items-center animate-fade-in-down z-50">
      <CheckCircle className="mr-3"/>
      <span>{message}</span>
    </div>
  );
};

export default Notification;
