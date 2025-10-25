import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Shield, Search } from 'lucide-react';

const Header = ({ cartCount, isAuthenticated, isAdmin, logout }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  
  const activeLinkStyle = {
    color: '#4FD1C5',
    textDecoration: 'none',
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (trimmedQuery) {
        navigate(`/products?q=${encodeURIComponent(trimmedQuery)}`);
    } else {
        navigate('/products');
    }
  };

  return (
    <header className="bg-gradient-to-r from-black to-secondary text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
           <NavLink to="/" className="relative text-3xl font-extrabold tracking-wider" style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.7)' }}>
              <span aria-hidden="true" className="absolute -top-6 -left-4 text-8xl font-black text-gray-500 opacity-10" style={{ fontFamily: 'serif' }}>
                A
              </span>
              <span className="relative bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                VINSKOP
              </span>
            </NavLink>
          <div className="hidden md:flex items-center space-x-6 ml-10">
            <NavLink 
              to="/" 
              className="hover:text-accent transition-colors duration-300" 
              style={({ isActive }) => isActive ? activeLinkStyle : {}}
            >
              Home
            </NavLink>
            <NavLink 
              to="/products" 
              className="hover:text-accent transition-colors duration-300" 
              style={({ isActive }) => isActive ? activeLinkStyle : {}}
            >
              Products
            </NavLink>
            {isAdmin && (
              <NavLink 
                  to="/admin" 
                  className="hover:text-accent transition-colors duration-300 flex items-center"
                  style={({ isActive }) => isActive ? activeLinkStyle : {}}
              >
                  <Shield className="w-4 h-4 mr-1" /> Admin
              </NavLink>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <form onSubmit={handleSearch} className="hidden md:block relative">
            <input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-56 bg-secondary text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 focus:w-72"
            />
            <button type="submit" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-accent">
              <Search className="w-5 h-5" />
            </button>
          </form>

          <NavLink to="/cart" className="relative hover:text-accent transition-colors duration-300">
            <ShoppingBag />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-primary text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className="hover:text-accent transition-colors duration-300">
                <User />
              </NavLink>
              <button onClick={logout} className="hover:text-accent transition-colors duration-300">
                <LogOut />
              </button>
            </>
          ) : (
            <NavLink to="/login" className="hover:text-accent transition-colors duration-300">
                <User />
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
