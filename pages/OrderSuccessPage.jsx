import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccessPage = ({ orderId }) => {
  return (
    <div className="container mx-auto px-6 py-12 text-center animate-fade-in">
      <div className="bg-white max-w-2xl mx-auto p-12 rounded-lg shadow-xl">
        <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
        <h1 className="text-4xl font-extrabold text-primary mb-4">Payment Successful!</h1>
        <p className="text-lg text-gray-600 mb-2">Thank you for your purchase.</p>
        <p className="text-gray-600 mb-8">
            Your order has been placed and is being processed.
        </p>
        {orderId && (
            <div className="bg-gray-100 p-4 rounded-lg mb-8">
                <p className="text-gray-700">Your Order ID is:</p>
                <p className="text-xl font-bold font-mono text-accent">{orderId}</p>
            </div>
        )}
        <Link
          to="/products"
          className="bg-accent text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-accent-hover transition-transform transform hover:scale-105 duration-300"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
