import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  const { id, name, description, price, imageUrl, stock } = product;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link to={`/products/${id}`} className="block">
        <div className="h-48 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/products/${id}`} className="block">
          <h3 className="text-lg font-semibold text-gray-800 hover:text-accent transition-colors mb-1 line-clamp-1">{name}</h3>
        </Link>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 h-10">{description}</p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-gray-900">${price.toFixed(2)}</span>
          <button 
            onClick={(e) => {
              e.preventDefault();
              onAddToCart(product);
            }}
            className="bg-accent text-white p-2 rounded-full hover:bg-accent-dark transition-colors"
            aria-label={`Add ${name} to cart`}
            disabled={stock === 0}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
        {stock < 5 && stock > 0 && (
          <p className="text-xs text-amber-600 mt-2">Only {stock} left in stock!</p>
        )}
        {stock === 0 && (
          <p className="text-xs text-red-600 mt-2">Out of stock</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
