import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const HomePage = ({ products, addToCart }) => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="animate-fade-in">
      <div className="bg-secondary text-white">
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl font-extrabold mb-4">Welcome to VINSKOP</h1>
          <p className="text-xl text-gray-300 mb-8">Discover the future of online shopping, powered by AI.</p>
          <Link
            to="/products"
            className="bg-accent text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-accent-hover transition-transform transform hover:scale-105 duration-300"
          >
            Shop Now
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center text-primary mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
