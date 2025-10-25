import React from 'react';
import { Link } from 'react-router-dom';
import { Package, User as UserIcon } from 'lucide-react';

const ProfilePage = ({ user, orders }) => {
  const userOrders = orders.filter(order => order.userId === user.id);

  const getStatusChip = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'paid':
        return 'bg-purple-100 text-purple-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'pending':
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 animate-fade-in">
      <h1 className="text-4xl font-bold text-primary mb-8">My Profile</h1>

      <div className="bg-white p-8 rounded-lg shadow-md mb-8">
        <div className="flex items-center mb-4">
          <UserIcon className="w-8 h-8 text-accent mr-4" />
          <h2 className="text-2xl font-semibold text-primary">Account Details</h2>
        </div>
        <div className="space-y-2 text-gray-700">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="flex items-center mb-6">
          <Package className="w-8 h-8 text-accent mr-4" />
          <h2 className="text-2xl font-semibold text-primary">Order History</h2>
        </div>
        {userOrders.length > 0 ? (
          <div className="space-y-6">
            {userOrders.map(order => (
              <div key={order.id} className="border rounded-lg p-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-3 mb-3">
                  <div>
                    <p className="font-semibold">Order ID: <span className="font-mono text-gray-600">{order.id}</span></p>
                    <p className="text-sm text-gray-500">Date: {order.date}</p>
                  </div>
                  <div className="flex items-center mt-2 md:mt-0">
                     <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusChip(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                     </span>
                     <p className="text-xl font-bold text-primary ml-4">${order.total.toFixed(2)}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Items:</h4>
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-sm py-1">
                        <span>{item.name} (x{item.quantity})</span>
                        <span className="text-gray-600">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-lg text-gray-600 mb-6">You haven't placed any orders yet.</p>
            <Link
                to="/products"
                className="bg-accent text-white font-bold py-3 px-8 rounded-md hover:bg-accent-hover transition-colors"
            >
                Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
