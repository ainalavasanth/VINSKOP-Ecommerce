import React, { useState } from 'react';
import MockPaymentForm from '../components/MockPaymentForm';

const CheckoutPage = ({ cartItems, cartTotal, placeOrder }) => {
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    addressLine1: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await placeOrder(shippingAddress);
    } catch (err) {
      setError(err.message || 'An error occurred during checkout.');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 animate-fade-in">
      <h1 className="text-4xl font-bold text-primary mb-8 text-center">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Shipping and Payment Forms */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit}>
            <div className="bg-white p-8 rounded-lg shadow-md mb-8">
              <h2 className="text-2xl font-semibold mb-6">Shipping Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" name="fullName" id="fullName" value={shippingAddress.fullName} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" required />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="addressLine1" className="block text-sm font-medium text-gray-700">Address</label>
                  <input type="text" name="addressLine1" id="addressLine1" value={shippingAddress.addressLine1} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" required />
                </div>
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                  <input type="text" name="city" id="city" value={shippingAddress.city} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" required />
                </div>
                <div>
                  <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700">Postal Code</label>
                  <input type="text" name="postalCode" id="postalCode" value={shippingAddress.postalCode} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" required />
                </div>
                 <div className="sm:col-span-2">
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country</label>
                  <input type="text" name="country" id="country" value={shippingAddress.country} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" required />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-6">Payment Details</h2>
                <MockPaymentForm />
            </div>
            
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative my-4" role="alert">
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="w-full mt-8 bg-accent text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-accent-hover transition-colors duration-300 disabled:bg-gray-400 flex items-center justify-center"
            >
                {loading && <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>}
                {loading ? 'Processing Payment...' : `Pay $${cartTotal.toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-lg shadow-md sticky top-24">
            <h2 className="text-2xl font-bold border-b pb-4 mb-4">Order Summary</h2>
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b last:border-0">
                <div className="flex items-center">
                    <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded mr-4" />
                    <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                </div>
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
             <div className="flex justify-between mt-4 pt-4 border-t font-bold text-xl">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
