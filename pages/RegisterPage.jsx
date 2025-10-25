import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const RegisterPage = ({ register }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    api: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const { name, email, password, confirmPassword } = formData;
    const nameValid = name.length >= 3;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const passwordValid = password.length >= 8 && /[a-zA-Z]/.test(password) && /\d/.test(password);
    const confirmPasswordValid = password === confirmPassword;
    
    setIsFormValid(nameValid && emailValid && passwordValid && confirmPasswordValid);
  }, [formData]);
  
  const handleValidation = (name, value) => {
    let errorMsg = '';
    switch(name) {
      case 'name':
        errorMsg = value.length < 3 ? 'Full name must be at least 3 characters long.' : '';
        break;
      case 'email':
        errorMsg = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Please enter a valid email address.' : '';
        break;
      case 'password':
        if (value.length < 8) errorMsg = 'Password must be at least 8 characters.';
        else if (!/[a-zA-Z]/.test(value) || !/\d/.test(value)) errorMsg = 'Password must contain at least one letter and one number.';
        break;
      case 'confirmPassword':
        errorMsg = value !== formData.password ? 'Passwords do not match.' : '';
        break;
      default:
        break;
    }
    setErrors(prev => ({...prev, [name]: errorMsg}));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    handleValidation(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setLoading(true);
    setErrors(prev => ({ ...prev, api: '' }));

    try {
      await register(formData.name, formData.email, formData.password);
      navigate('/login', { state: { message: 'Account created successfully! Please log in.' } });
    } catch (err) {
      setErrors(prev => ({ ...prev, api: err.message || 'Registration failed. Please try again.'}));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] animate-fade-in py-12">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-primary mb-2">Create Your Account</h2>
        <p className="text-center text-gray-500 mb-6">Join VINSKOP today!</p>

        {errors.api && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-4" role="alert">
            <span className="block sm:inline">{errors.api}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">Full Name</label>
            <input
              className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.name ? 'border-red-500' : 'focus:ring-2 focus:ring-accent'}`}
              id="name" type="text" placeholder="John Doe" name="name" value={formData.name} onChange={handleChange} required />
            {errors.name && <p className="text-red-500 text-xs italic mt-1">{errors.name}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email Address</label>
            <input
              className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.email ? 'border-red-500' : 'focus:ring-2 focus:ring-accent'}`}
              id="email" type="email" placeholder="you@example.com" name="email" value={formData.email} onChange={handleChange} required />
            {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email}</p>}
          </div>

          <div className="mb-4 relative">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Create Password</label>
            <input
              className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.password ? 'border-red-500' : 'focus:ring-2 focus:ring-accent'}`}
              id="password" type={showPassword ? 'text' : 'password'} placeholder="******************" name="password" value={formData.password} onChange={handleChange} required />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[40px] text-gray-500">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
            {errors.password && <p className="text-red-500 text-xs italic mt-1">{errors.password}</p>}
          </div>
          
          <div className="mb-6 relative">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">Confirm Password</label>
            <input
              className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.confirmPassword ? 'border-red-500' : 'focus:ring-2 focus:ring-accent'}`}
              id="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} placeholder="******************" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
             <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-[40px] text-gray-500">{showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
            {errors.confirmPassword && <p className="text-red-500 text-xs italic mt-1">{errors.confirmPassword}</p>}
          </div>

          <div className="flex items-center justify-between">
            <button
              className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed"
              type="submit"
              disabled={loading || !isFormValid}
            >
              {loading && <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>}
              {loading ? 'Signing Up...' : 'Sign Up'}
            </button>
          </div>
        </form>
        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-accent hover:text-accent-hover">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
