import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetailPage = ({ products, addToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div className="container mx-auto text-center py-20 text-2xl">Product not found.</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };
  
  return (
    <div className="container mx-auto px-6 py-12 animate-fade-in">
      <div className="bg-white p-8 rounded-lg shadow-xl md:flex md:space-x-12">
        <div className="md:w-1/2">
          <img src={product.imageUrl} alt={product.name} className="w-full rounded-lg object-cover" />
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0">
          <span className="text-gray-500 font-semibold">{product.category}</span>
          <h1 className="text-4xl font-bold text-primary my-2">{product.name}</h1>
          <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
          <p className="text-4xl font-extrabold text-accent mb-6">${product.price.toFixed(2)}</p>
          
          <div className="flex items-center space-x-4 mb-6">
            <label htmlFor="quantity" className="font-semibold text-lg">Quantity:</label>
            <input 
              type="number" 
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-20 p-2 border rounded-md text-center"
              min="1"
            />
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-accent text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-accent-hover transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
