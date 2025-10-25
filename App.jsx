import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderSuccessPage from './pages/OrderSuccessPage.jsx';
import OrderFailedPage from './pages/OrderFailedPage.jsx';
import Notification from './components/Notification.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import { useCart } from './hooks/useCart.js';

// Mock Data
const MOCK_PRODUCTS = [
    { id: 1, name: 'Wireless Headphones', description: 'High-fidelity sound with noise-cancellation.', price: 199.99, imageUrl: 'https://picsum.photos/seed/headphones/400/400', category: 'Electronics', stock: 50 },
    { id: 2, name: 'Smartwatch Series 7', description: 'Stay connected on the go. Tracks fitness and more.', price: 399.00, imageUrl: 'https://picsum.photos/seed/watch/400/400', category: 'Electronics', stock: 30 },
    { id: 3, name: 'Organic Cotton T-Shirt', description: 'Soft, breathable, and eco-friendly. Perfect for everyday wear.', price: 25.00, imageUrl: 'https://picsum.photos/seed/tshirt/400/400', category: 'Apparel', stock: 120 },
    { id: 4, name: 'Leather Messenger Bag', description: 'Stylish and durable, carry your essentials in style.', price: 120.50, imageUrl: 'https://picsum.photos/seed/bag/400/400', category: 'Accessories', stock: 25 },
    { id: 5, name: 'Modern Desk Lamp', description: 'Sleek design with adjustable brightness.', price: 75.00, imageUrl: 'https://picsum.photos/seed/lamp/400/400', category: 'Home', stock: 40 },
    { id: 6, name: 'Insulated Water Bottle', description: 'Keeps your drinks cold for 24 hours or hot for 12.', price: 30.00, imageUrl: 'https://picsum.photos/seed/bottle/400/400', category: 'Accessories', stock: 80 },
    { id: 7, name: 'Yoga Mat', description: 'Eco-friendly, non-slip mat for your daily practice.', price: 45.00, imageUrl: 'https://picsum.photos/seed/yoga/400/400', category: 'Sports', stock: 60 },
    { id: 8, name: 'Gourmet Coffee Beans', description: 'A rich, aromatic blend from South America.', price: 22.00, imageUrl: 'https://picsum.photos/seed/coffee/400/400', category: 'Home', stock: 100 },
];

const MOCK_ORDERS = [];

// Get users from localStorage or use default mock users
const getInitialUsers = () => {
    try {
        const savedUsers = localStorage.getItem('users');
        if (savedUsers) {
            return JSON.parse(savedUsers);
        }
    } catch (error) {
        console.error('Failed to parse users from localStorage', error);
        localStorage.removeItem('users');
    }
    // Return default users if none in localStorage
    return [
        { id: 1, name: 'Admin User', email: 'admin@test.com', password_HACK: 'password123', isAdmin: true, createdAt: new Date().toISOString() },
        { id: 2, name: 'Regular User', email: 'user@test.com', password_HACK: 'password123', isAdmin: false, createdAt: new Date().toISOString() },
    ];
};

const INITIAL_MOCK_USERS = getInitialUsers();

// Main App Logic
const AppContent = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Initialize state with user from localStorage if available
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState(MOCK_ORDERS);
    const [users, setUsers] = useState(INITIAL_MOCK_USERS);
    const [currentUser, setCurrentUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem('currentUser');
            return savedUser ? JSON.parse(savedUser) : null;
        } catch (error) {
            console.error('Failed to parse user data from localStorage', error);
            localStorage.removeItem('currentUser');
            return null;
        }
    });
    const [loading, setLoading] = useState(true);
    const [notification, setNotification] = useState(null);
    const { cartItems, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, cartTotal } = useCart();
    const [latestOrderId, setLatestOrderId] = useState(null);
    
    // Load products on component mount
    useEffect(() => {
        setLoading(true);
        
        // Load products
        const loadProducts = async () => {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setProducts(MOCK_PRODUCTS);
            setLoading(false);
        };
        
        loadProducts();
    }, []);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleAddToCart = (product, quantity = 1) => {
        addToCart(product, quantity);
        showNotification(`${product.name} added to cart!`);
    };

    const handleRegister = async (name, email, pass) => {
        // Simulate API call
        await new Promise(res => setTimeout(res, 1000));
        
        if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
            throw new Error("This email is already registered.");
        }
        
        const newUser = {
            id: Date.now(),
            name,
            email: email.toLowerCase(),
            password_HACK: pass,
            isAdmin: false,
            createdAt: new Date().toISOString(),
        };
        
        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        
        // Save users to localStorage
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        
        // Auto-login after registration
        setCurrentUser(newUser);
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        
        return newUser;
    };

    const handleLogin = async (email, pass) => {
        await new Promise(res => setTimeout(res, 1000));
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (user && user.password_HACK === pass) {
            // Save user to state and localStorage
            setCurrentUser(user);
            localStorage.setItem('currentUser', JSON.stringify(user));
            showNotification(`Welcome back, ${user.name}!`);
            navigate(user.isAdmin ? '/admin' : '/');
            return user;
        } else {
            throw new Error("Invalid email or password.");
        }
    };
    
    const handleLogout = () => {
        // Clear user from state and localStorage
        setCurrentUser(null);
        localStorage.removeItem('currentUser');
        showNotification("You've been logged out.");
        navigate('/');
    };
    
    const handlePlaceOrder = async (shippingAddress) => {
        if (!currentUser || cartItems.length === 0) {
            throw new Error("Cannot place order.");
        }
    
        const newOrderId = `ORD-${Date.now()}`;
        setLatestOrderId(newOrderId);
    
        const newOrder = {
            id: newOrderId,
            userId: currentUser.id,
            items: cartItems,
            total: cartTotal,
            date: new Date().toISOString().split('T')[0],
            status: 'pending',
            shippingAddress,
            paymentDetails: {
                paymentGateway: 'mock-gateway',
                paymentIntentId: `pi_${Date.now()}`
            }
        };
    
        setOrders(prev => [...prev, newOrder]);
    
        // Simulate payment processing
        await new Promise(res => setTimeout(res, 2000));
    
        // Simulate random success/failure
        const isSuccess = Math.random() > 0.2; // 80% success rate
    
        if (isSuccess) {
            setOrders(prev => prev.map(o => o.id === newOrderId ? { ...o, status: 'paid' } : o));
            clearCart();
            navigate('/order-success');
        } else {
            setOrders(prev => prev.map(o => o.id === newOrderId ? { ...o, status: 'failed' } : o));
            navigate('/order-failed');
        }
    };

    const addProduct = (productData) => {
        const newProduct = { ...productData, id: Date.now() };
        setProducts(prev => [newProduct, ...prev]);
        showNotification("Product added successfully!");
    };
    
    const updateProduct = (updatedProduct) => {
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
        showNotification("Product updated successfully!");
    };

    if (loading) {
        return <div className="h-screen w-screen flex items-center justify-center"><LoadingSpinner /></div>;
    }

    const ProtectedRoute = ({ children, adminOnly = false, condition = true }) => {
        if (!currentUser) {
          return <Navigate to="/login" state={{ from: location }} replace />;
        }
        if (adminOnly && !currentUser.isAdmin) {
            return <Navigate to="/" replace />;
        }
        if (!condition) {
            return <Navigate to="/" replace />;
        }
        return children;
    };

    return (
        <div className="flex flex-col min-h-screen">
            {notification && <Notification message={notification} onClose={() => setNotification(null)} />}
            <Header cartCount={cartCount} isAuthenticated={!!currentUser} isAdmin={!!currentUser?.isAdmin} logout={handleLogout} />
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<HomePage products={products} addToCart={handleAddToCart} />} />
                    <Route path="/products" element={<ProductsPage products={products} addToCart={handleAddToCart} />} />
                    <Route path="/products/:id" element={<ProductDetailPage products={products} addToCart={handleAddToCart} />} />
                    <Route path="/cart" element={<CartPage cartItems={cartItems} updateQuantity={updateQuantity} removeFromCart={removeFromCart} cartTotal={cartTotal} isAuthenticated={!!currentUser} />} />
                    <Route path="/login" element={<LoginPage login={handleLogin} />} />
                    <Route path="/register" element={<RegisterPage register={handleRegister} />} />
                    <Route 
                        path="/profile" 
                        element={
                            <ProtectedRoute>
                                <ProfilePage user={currentUser} orders={orders} />
                            </ProtectedRoute>
                        } 
                    />
                    <Route 
                        path="/checkout" 
                        element={
                            <ProtectedRoute condition={cartItems.length > 0}>
                                <CheckoutPage 
                                    cartItems={cartItems} 
                                    cartTotal={cartTotal} 
                                    placeOrder={handlePlaceOrder} 
                                />
                            </ProtectedRoute>
                        } 
                    />
                    <Route 
                        path="/admin" 
                        element={
                            <ProtectedRoute adminOnly>
                                <AdminDashboardPage 
                                    products={products} 
                                    orders={orders} 
                                    addProduct={addProduct} 
                                    updateProduct={updateProduct} 
                                />
                            </ProtectedRoute>
                        } 
                    />
                    <Route path="/order-success" element={<OrderSuccessPage orderId={latestOrderId} />} />
                    <Route path="/order-failed" element={<OrderFailedPage />} />
                    <Route path="*" element={<div className="container mx-auto p-4"><h2>404 - Page Not Found</h2></div>} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
};

const App = () => {
    return (
        <HashRouter>
            <AppContent />
        </HashRouter>
    );
};

// Add error boundary for better error handling
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error caught by error boundary:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return <div className="p-4 text-red-600">Something went wrong. Please refresh the page.</div>;
        }
        return this.props.children;
    }
}

export default App;
