import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const CartPage = ({ cartItems, updateQuantity, removeFromCart, cartTotal, isAuthenticated }) => {
  const canCheckout = isAuthenticated && cartItems.length > 0;

  return (
    <div className="container mx-auto px-6 py-8 animate-fade-in">
      <h1 className="text-4xl font-bold text-primary mb-8 text-center">Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center bg-white p-12 rounded-lg shadow-md">
          <p className="text-xl text-gray-600 mb-6">Your cart is empty.</p>
          <Link
            to="/products"
            className="bg-accent text-white font-bold py-3 px-8 rounded-md hover:bg-accent-hover transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center border-b py-4 last:border-b-0">
                <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md mr-4" />
                <div className="flex-grow">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-gray-600">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10) || 1)}
                    className="w-16 p-2 border rounded-md text-center"
                    min="1"
                  />
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                    <Trash2 />
                  </button>
                </div>
                <div className="w-24 text-right font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h2 className="text-2xl font-bold border-b pb-4 mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">Free</span>
              </div>
              <div className="flex justify-between font-bold text-xl border-t pt-4">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <Link
                to={canCheckout ? "/checkout" : "/login"}
                className={`w-full text-center block bg-accent text-white font-bold py-3 mt-6 rounded-lg text-lg transition-colors ${canCheckout ? 'hover:bg-accent-hover' : 'bg-gray-400 cursor-not-allowed'}`}
                onClick={(e) => !canCheckout && e.preventDefault()}
                aria-disabled={!canCheckout}
              >
                Proceed to Checkout
              </Link>
              {!isAuthenticated && cartItems.length > 0 && <p className="text-center text-red-500 text-sm mt-2">Please log in to proceed to checkout.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
