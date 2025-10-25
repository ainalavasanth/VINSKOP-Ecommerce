import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const ProductsPage = ({ products, addToCart }) => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q');
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('default');

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products]);

  const filteredAndSortedProducts = useMemo(() => {
    let resultingProducts = products;

    if (searchQuery) {
      const lowercasedQuery = searchQuery.toLowerCase();
      resultingProducts = resultingProducts.filter(p => 
        p.name.toLowerCase().includes(lowercasedQuery) ||
        p.description.toLowerCase().includes(lowercasedQuery)
      );
    }
    
    if (filter !== 'All') {
      resultingProducts = resultingProducts.filter(p => p.category === filter);
    }

    let sorted = [...resultingProducts];
    if (sort === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sort === 'name-asc') {
        sorted.sort((a,b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [products, filter, sort, searchQuery]);

  return (
    <div className="container mx-auto px-6 py-8 animate-fade-in">
      <h1 className="text-4xl font-bold text-primary mb-8 text-center">
        {searchQuery ? `Results for "${searchQuery}"` : 'Our Products'}
      </h1>
      
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-white p-4 rounded-lg shadow-sm">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <label htmlFor="category" className="font-semibold text-gray-700">Category:</label>
          <select 
            id="category"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="p-2 border rounded-md focus:ring-accent focus:border-accent"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div className="flex items-center space-x-4">
          <label htmlFor="sort" className="font-semibold text-gray-700">Sort by:</label>
          <select 
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="p-2 border rounded-md focus:ring-accent focus:border-accent"
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A-Z</option>
          </select>
        </div>
      </div>
      
      {filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredAndSortedProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      ) : (
        <div className="text-center bg-white p-12 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-primary mb-4">No Products Found</h2>
          <p className="text-gray-600">
            {searchQuery
              ? `We couldn't find any products for "${searchQuery}". Try adjusting your search or filters.`
              : 'There are no products matching the current filters. Try removing some.'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
