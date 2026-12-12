import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { currentThemeKey, setCurrentThemeKey, themes } = useTheme();
  const { cartCount } = useCart();
  const { user, openAuthModal } = useAuth();

  const handleCartClick = (e) => {
    setIsMenuOpen(false);
    if (!user) {
      e.preventDefault();
      openAuthModal('login');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center py-2 px-4 md:px-[5%] bg-background text-text-primary sticky top-0 z-50 shadow-soft border-b border-black/5 transition-colors duration-300">

      {/* Mobile & Desktop Header Section */}
      <div className="flex justify-between items-center w-full md:w-auto mb-0 md:mb-0">

        {/* Mobile: Left (Menu Button) */}
        <button
          className="md:hidden text-primary flex-1 flex justify-start"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Brand - Middle on Mobile, Left on Desktop */}
        <Link to="/" className="flex items-center gap-1 group flex-[2] md:flex-none justify-center md:justify-start">
          {/* Logo Circle with Attached TM Mini Circle */}
          <div className="relative flex-shrink-0">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border border-primary/20 group-hover:scale-105 transition-transform duration-300 shadow-soft">
              <img
                src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/brandlogo.webp"
                alt="Logo"
                className="w-full h-full object-cover" 
              />
            </div>
          </div>

          {/* Brand Text */}
          <div className="flex flex-col justify-center p overflow-hidden">
            <h1 className="text-[20px] sm:text-xl md:text-xl font-extrabold text-primary tracking-tight leading-none whitespace-nowrap">
              Sri Manikanta's
            </h1>
            <h1 className="text-[9px] min-[360px]:text-[17px] sm:text-xl md:text-xl font-extrabold text-primary tracking-tight leading-none mt-0.5 md:-mt-2.5 whitespace-nowrap">
              Original Madugula Halwa
            </h1>
          </div>
        </Link>

        {/* Mobile: Right (Cart Icon) */}
        <div className="md:hidden flex-1 flex justify-end">
          <Link
            to="/cart"
            onClick={handleCartClick}
            className="relative text-text-primary hover:text-primary transition-colors duration-300"
          >
            <ShoppingCart size={28} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-background text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-soft">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Middle Links */}
      <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row flex-[2] justify-center items-center w-full md:w-auto mb-6 md:mb-0`}>
        <ul className="flex flex-col md:flex-row justify-center w-full md:w-auto gap-6 md:gap-10 list-none text-center">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                end
                className={({ isActive }) => `
                  text-text-primary font-medium text-lg relative transition-colors duration-300
                  after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-primary after:transition-all
                  ${isActive ? 'text-primary after:w-full' : 'hover:text-primary after:w-0 hover:after:w-full'}
                `}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Side */}
      <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row justify-end items-center gap-6 w-full md:w-auto`}>


        {/* Cart */}
        <Link
          to="/cart"
          onClick={handleCartClick}
          className="relative text-text-primary hover:text-primary transition-colors duration-300 flex items-center gap-2"
        >
          <ShoppingCart size={24} />
          <span className="md:hidden font-medium">Cart</span>

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-background text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-soft">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Profile/Login */}
        {user ? (
          <Link
            to={user.role === 'admin' ? '/admin' : '/profile'}
            className={`flex items-center gap-3 p-1 pr-4 rounded-full border transition-all bg-white/50 group ${location.pathname === (user.role === 'admin' ? '/admin' : '/profile')
              ? 'border-primary bg-primary/5'
              : 'border-primary/20 hover:border-primary'
              }`}
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#3E2723] to-[#2D1A11] text-[#D4AF37] border-2 border-primary group-hover:scale-105 transition-transform flex items-center justify-center font-black text-xs uppercase">
              {`${user.firstName?.charAt(0) || ''}${user.lastName?.charAt(0) || ''}` || 'C'}
            </div>

            <div className="flex flex-col">
              <span className="text-xs font-bold text-primary uppercase tracking-tighter">
                {user.role === 'admin' ? 'Admin' : 'Member'}
              </span>
              <span className="text-sm font-bold text-text-primary leading-none">
                {user.firstName
                  ? `${user.firstName}${user.lastName ? ' ' + user.lastName.charAt(0) + '.' : ''}`
                  : user.email
                    ? user.email.split('@')[0]
                    : 'User'}
              </span>
            </div>
          </Link>
        ) : (
          <button
            className="bg-transparent text-primary border-2 border-primary px-6 py-2 rounded-full font-bold hover:bg-primary hover:text-background transition-all duration-300"
            onClick={() => {
              setIsMenuOpen(false);
              openAuthModal('login');
            }}
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;