import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, User, Store, ShoppingCart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const MobileBottomNav = () => {
  const { user, openAuthModal } = useAuth();
  const { cartCount } = useCart();

  const handleCartClick = (e) => {
    if (!user) {
      e.preventDefault();
      openAuthModal('login');
    }
  };

  const handleProfileClick = (e) => {
    if (!user) {
      e.preventDefault();
      openAuthModal('login');
    }
  };

  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-[9990] bg-[#F9F5EC] rounded-full px-5 py-3 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-[#E8DFD1]">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 transition-colors duration-300 ${isActive ? 'text-[#3E2723]' : 'text-[#8D6E63]'}`
        }
      >
        <Home size={20} strokeWidth={2} />
        <span className="text-[10px] font-bold tracking-wide">Home</span>
      </NavLink>

      <NavLink
        to="/products"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 transition-colors duration-300 ${isActive ? 'text-[#3E2723]' : 'text-[#8D6E63]'}`
        }
      >
        <ShoppingBag size={20} strokeWidth={2} />
        <span className="text-[10px] font-bold tracking-wide">Items</span>
      </NavLink>

       <NavLink
        to="/cart"
        onClick={handleCartClick}
        className={({ isActive }) =>
          `relative flex flex-col items-center gap-1 transition-colors duration-300 ${isActive ? 'text-[#3E2723]' : 'text-[#8D6E63]'}`
        }
      >
        <div className="relative">
          <ShoppingCart size={20} strokeWidth={2} />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-[#3E2723] text-[#F9F5EC] text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold tracking-wide">Cart</span>
      </NavLink>

      <NavLink
        to="/franchise"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 transition-colors duration-300 ${isActive ? 'text-[#3E2723]' : 'text-[#8D6E63]'}`
        }
      >
        <Store size={20} strokeWidth={2} />
        <span className="text-[10px] font-bold tracking-wide">Shops</span>
      </NavLink>

     {/* Franchises */}

      <NavLink
        to={user ? (user.role === 'admin' ? '/admin' : '/profile') : '#'}
        onClick={handleProfileClick}
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 transition-colors duration-300 ${isActive ? 'text-[#3E2723]' : 'text-[#8D6E63]'}`
        }
      >
        <User size={20} strokeWidth={2} />
        <span className="text-[10px] font-bold tracking-wide">Profile</span>
      </NavLink>
    </div>
  );
};

export default MobileBottomNav;
