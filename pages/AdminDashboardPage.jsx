import React, { useState } from 'react';

const AdminDashboardPage = ({ products, orders, addProduct, updateProduct }) => {
  const [activeTab, setActiveTab] = useState('products');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  const openModal = (product = null) => {
    setCurrentProduct(product || { name: '', description: '', price: 0, imageUrl: `https://picsum.photos/seed/${Date.now()}/400/400`, category: '', stock: 0 });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentProduct(null);
  };

  const handleFormChange = (e) => {
    if (currentProduct) {
      setCurrentProduct({ ...currentProduct, [e.target.name]: e.target.value });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (currentProduct) {
      if ('id' in currentProduct && currentProduct.id) {
        updateProduct(currentProduct);
      } else {
        addProduct(currentProduct);
      }
      closeModal();
    }
  };

  const getStatusChipClass = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-200 text-green-800';
      case 'shipped':
        return 'bg-blue-200 text-blue-800';
      case 'paid':
        return 'bg-cyan-200 text-cyan-800';
      case 'pending':
        return 'bg-yellow-200 text-yellow-800';
      case 'failed':
        return 'bg-red-200 text-red-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 animate-fade-in">
      <h1 className="text-4xl font-bold text-primary mb-8">Admin Dashboard</h1>

      <div className="flex border-b mb-8">
        <button onClick={() => setActiveTab('products')} className={`py-2 px-4 text-lg ${activeTab === 'products' ? 'border-b-2 border-accent text-accent font-semibold' : 'text-gray-500'}`}>
          Manage Products
        </button>
        <button onClick={() => setActiveTab('orders')} className={`py-2 px-4 text-lg ${activeTab === 'orders' ? 'border-b-2 border-accent text-accent font-semibold' : 'text-gray-500'}`}>
          View Orders
        </button>
      </div>

      {activeTab === 'products' && (
        <div>
          <button onClick={() => openModal()} className="bg-accent text-white font-bold py-2 px-4 rounded mb-6 hover:bg-accent-hover">Add New Product</button>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b">
                        <th className="py-2">Name</th>
                        <th className="py-2">Category</th>
                        <th className="py-2">Price</th>
                        <th className="py-2">Stock</th>
                        <th className="py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id} className="border-b">
                            <td className="py-2">{p.name}</td>
                            <td className="py-2">{p.category}</td>
                            <td className="py-2">${p.price.toFixed(2)}</td>
                            <td className="py-2">{p.stock}</td>
                            <td className="py-2"><button onClick={() => openModal(p)} className="text-blue-500 hover:underline">Edit</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <table className="w-full text-left">
                <thead>
                    <tr className="border-b">
                        <th className="py-2">Order ID</th>
                        <th className="py-2">Date</th>
                        <th className="py-2">Total</th>
                        <th className="py-2">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(o => (
                        <tr key={o.id} className="border-b">
                            <td className="py-2 font-mono text-sm">{o.id}</td>
                            <td className="py-2">{o.date}</td>
                            <td className="py-2">${o.total.toFixed(2)}</td>
                            <td className="py-2"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusChipClass(o.status)}`}>{o.status.charAt(0).toUpperCase() + o.status.slice(1)}</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      )}

      {isModalOpen && currentProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6">{currentProduct.id ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleFormSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block mb-1 font-semibold">Product Name</label>
                    <input type="text" name="name" value={currentProduct.name || ''} onChange={handleFormChange} className="w-full p-2 border rounded" required />
                 </div>
                 <div>
                    <label className="block mb-1 font-semibold">Category</label>
                    <input type="text" name="category" value={currentProduct.category || ''} onChange={handleFormChange} className="w-full p-2 border rounded" required />
                 </div>
                 <div>
                    <label className="block mb-1 font-semibold">Price</label>
                    <input type="number" name="price" value={currentProduct.price || ''} onChange={handleFormChange} className="w-full p-2 border rounded" required />
                 </div>
                 <div>
                    <label className="block mb-1 font-semibold">Stock</label>
                    <input type="number" name="stock" value={currentProduct.stock || ''} onChange={handleFormChange} className="w-full p-2 border rounded" required />
                 </div>
              </div>
              
              <div className="mt-4">
                <label className="block mb-1 font-semibold">Description</label>
                <textarea 
                    name="description" 
                    value={currentProduct.description || ''} 
                    onChange={handleFormChange} 
                    rows={4} 
                    className="w-full p-2 border rounded" 
                    required
                ></textarea>
              </div>

              <div className="mt-6 flex justify-end space-x-4">
                <button type="button" onClick={closeModal} className="bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">Cancel</button>
                <button type="submit" className="bg-accent text-white font-bold py-2 px-4 rounded">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
