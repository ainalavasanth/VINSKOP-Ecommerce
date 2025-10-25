import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle } from 'lucide-react';

const OrderFailedPage = () => {
  return (
    <div className="container mx-auto px-6 py-12 text-center animate-fade-in">
      <div className="bg-white max-w-2xl mx-auto p-12 rounded-lg shadow-xl">
        <XCircle className="w-24 h-24 text-red-500 mx-auto mb-6" />
        <h1 className="text-4xl font-extrabold text-primary mb-4">Payment Failed</h1>
        <p className="text-lg text-gray-600 mb-8">
            Unfortunately, we were unable to process your payment. Please check your payment details and try again.
        </p>
        <Link
          to="/checkout"
          className="bg-secondary text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary transition-colors duration-300"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
};

export default OrderFailedPage;
