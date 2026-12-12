import React, { useState } from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { ThemeCard } from '../ui/ThemeComponents';
import { useToast } from '../../contexts/ToastContext';

const CartItems = ({ cartItems, removeFromCart, updateQuantity }) => {
  const { showToast } = useToast();
  const [itemToDelete, setItemToDelete] = useState(null);

  const handleIncrease = (item) => {
    updateQuantity(item.cartItemId, item.quantity + 1);
    showToast(`Increased quantity of ${item.name}`, 'success');
  };

  const handleDecrease = (item) => {
    if (item.quantity === 1) {
      setItemToDelete(item);
    } else {
      updateQuantity(item.cartItemId, item.quantity - 1);
    }
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      removeFromCart(itemToDelete.cartItemId);
      showToast(`${itemToDelete.name} removed`, 'success');
      setItemToDelete(null);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header */}
      <div className="grid grid-cols-12 gap-2 md:gap-4 pb-4 border-b border-text-primary/10 text-text-secondary font-bold text-[10px] md:text-sm uppercase tracking-wider">
        <div className="col-span-5 md:col-span-6">Product</div>
        <div className="col-span-2 text-center">Price</div>
        <div className="col-span-3 md:col-span-2 text-center">Quantity</div>
        <div className="col-span-2 text-right">Total</div>
      </div>

      {/* Item List */}
      <div className="flex flex-col">
        {cartItems.map((item) => (
          <ThemeCard 
            key={`${item.id}-${item.weight}`} 
            className="p-0 border-none shadow-none bg-transparent hover:shadow-none hover:translate-y-0"
          >
            <div className="grid grid-cols-12 gap-2 md:gap-4 items-center border-b border-text-primary/5 py-4 md:py-6">
              {/* Product Details */}
              <div className="col-span-5 md:col-span-6 flex items-center gap-2 md:gap-4 w-full">
                <button
                  onClick={() => setItemToDelete(item)}
                  className="text-text-secondary hover:text-red-500 transition-colors p-1 md:p-2 rounded-full hover:bg-red-50 shrink-0"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                </button>

                <div className="w-12 h-12 md:w-24 md:h-24 rounded-lg overflow-hidden bg-white border border-black/5 shrink-0 shadow-sm">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex flex-col gap-0 md:gap-1 min-w-0">
                  <h3 className="font-bold text-[11px] md:text-lg text-text-primary truncate leading-tight">
                    {item.name}
                  </h3>
                  <div className="flex flex-wrap gap-1 md:gap-2 text-[9px] md:text-sm">
                    <span className="text-primary font-bold">{item.weight}</span>
                    <span className="hidden md:inline text-text-secondary">•</span>
                    <span className="hidden md:inline text-text-secondary ">{item.category}</span>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="col-span-2 text-center">
                <span className="font-bold text-[11px] md:text-base text-text-primary"> 
                  ₹{item.price}
                </span>
              </div>

              {/* Quantity */}
              <div className="col-span-3 md:col-span-2 flex justify-center">
                <div className="flex items-center bg-card border border-text-primary/10 rounded-full p-0.5 md:p-1 shadow-sm scale-90 md:scale-100">
                  <button
                    onClick={() => handleDecrease(item)}
                    className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full hover:bg-primary/10 text-text-primary transition-colors disabled:opacity-30"
                  >
                    <Minus size={12} className="md:w-4 md:h-4" />
                  </button>
                  <span className="w-5 md:w-8 text-center font-bold text-[11px] md:text-base text-text-primary">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleIncrease(item)}
                    className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full hover:bg-primary/10 text-text-primary transition-colors"
                  >
                    <Plus size={12} className="md:w-4 md:h-4" />
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="col-span-2 text-right">
                <span className="font-black text-primary text-[12px] md:text-xl">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            </div>
          </ThemeCard>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {itemToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-background rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200 border border-primary/10">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Remove Item?</h3>
              <p className="text-text-secondary text-sm mb-6">
                Are you sure you want to remove <span className="font-bold text-text-primary">{itemToDelete.name}</span> from your cart?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setItemToDelete(null)}
                  className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItems;
