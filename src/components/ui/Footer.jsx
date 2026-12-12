import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { SOCIAL_LINKS, STORE_DETAILS } from '../../utils/allContacts';
import { useAuth } from '../../contexts/AuthContext';

const Footer = () => {
  const { user, openAuthModal } = useAuth();
  return (
    <footer className="bg-secondary text-accent px-[5%] rounded-t-[40px] relative mt-1 pt-10 transition-colors duration-300">

      {/* Top Divider */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-accent/10">

        {/* Brand Col */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <div className="text-3xl font-bold text-primary">Nakireddy Brother's</div>
            <div className="text-sm md:text-base font-bold text-white uppercase tracking-wider">Sri Manikanta's Original Madugula Halwa</div>
          </div>
          <p className="text-accent/80 leading-relaxed text-sm">
            Authentically handcrafted traditional halwas made with premium ingredients, preserving the original Madugula sweetness for generations.
          </p>
          <div className="flex flex-row gap-3 flex-wrap">
            <span className="text-primary text-sm font-medium flex items-center gap-2">
              ✔ 100% Authentic
            </span>

            <span className="text-primary text-sm font-medium flex items-center gap-2">
              ✔ Pure Ingredients
            </span>

            <span className="text-primary text-sm font-medium flex items-center gap-2">
              ✔ Freshly Crafted
            </span>
          </div>
        </div>

        {/* Links Col */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h4 className="text-lg font-semibold text-accent">Pages</h4>
          <ul className="grid grid-cols-2 md:flex md:flex-col gap-4 list-none">
            <li><Link to="/" className="text-accent/70 hover:text-primary hover:translate-x-1 transition-all duration-300 inline-block">Home</Link></li>
            <li><Link to="/products" className="text-accent/70 hover:text-primary hover:translate-x-1 transition-all duration-300 inline-block">Products</Link></li>
            <li><Link to="/about" className="text-accent/70 hover:text-primary hover:translate-x-1 transition-all duration-300 inline-block">About Us</Link></li>
            <li><Link to="/contact" className="text-accent/70 hover:text-primary hover:translate-x-1 transition-all duration-300 inline-block">Contact Us</Link></li>
          </ul>
        </div>

        {/* Account Col */}
        {/* <div className="lg:col-span-2 flex flex-col gap-6">
          <h4 className="text-lg font-semibold text-accent">User Access</h4>
          <ul className="flex flex-col gap-4 list-none">
            <li><Link to="/cart" className="text-accent/70 hover:text-primary hover:translate-x-1 transition-all duration-300 inline-block">Cart</Link></li>
          </ul>
          <div className="mt-4">
            {user ? (
              <Link to={user.role === 'admin' ? '/admin' : '/profile'} className="inline-block bg-transparent text-primary border border-primary px-6 py-2 rounded-full font-medium hover:bg-primary hover:text-secondary transition-all duration-300 mb-2">Profile</Link>
            ) : (
              <button onClick={() => openAuthModal('login')} className="bg-transparent text-primary border border-primary px-6 py-2 rounded-full font-medium hover:bg-primary hover:text-secondary transition-all duration-300 mb-2">Login</button>
            )}
            <p className="text-xs text-accent/50">Secure and seamless account access.</p>
          </div>
        </div> */}

        {/* Contact Col */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h4 className="text-lg font-semibold text-accent">Contact Us</h4>
          <address className="not-italic flex flex-col gap-4 text-accent/80 text-sm">
            {/* <p>{STORE_DETAILS.address}</p>  */}
            <p>{STORE_DETAILS.address}</p>
            <p>Phone: <a href={SOCIAL_LINKS.callLink} className="hover:text-primary transition-colors no-underline">{STORE_DETAILS.phone}</a></p>
            <p>Email: <a href={`mailto:${STORE_DETAILS.email}`} className="text-accent/80 hover:text-primary transition-colors no-underline">{STORE_DETAILS.email}</a></p>
            <p>Working Hours: {STORE_DETAILS.workingHours}</p>
          </address>
          <div className="flex gap-6 mt-2">
            <a href={SOCIAL_LINKS.instagramLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors duration-300" aria-label="Instagram"><InstagramIcon size={24} /></a>
            <a href={SOCIAL_LINKS.facebookLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors duration-300" aria-label="Facebook"><FacebookIcon size={24} /></a>
            <a href={SOCIAL_LINKS.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors duration-300" aria-label="WhatsApp"><WhatsAppIcon size={24} /></a>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center py-8 text-accent/60 text-sm gap-4 text-center md:text-left">
        <div>
          <p>© 2026 {STORE_DETAILS.brandName} -  All Rights Reserved.</p>
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-2">
          <Link to="/refund-policy" className="hover:text-primary transition-colors duration-300">Refund Policy</Link>
          <Link to="/privacy-policy" className="hover:text-primary transition-colors duration-300">Privacy Policy</Link>
          <Link to="/shipping-policy" className="hover:text-primary transition-colors duration-300">Shipping Policy</Link>
          <Link to="/terms-conditions" className="hover:text-primary transition-colors duration-300">Terms & Conditions</Link>
        </div>
      </div>

      {/* Developer Credit */}
      <div className="pb-28 md:pb-6 pt-0 text-center">
        <p className="text-[10px] text-accent/50 font-medium tracking-widest uppercase">
          Designed & Developed By Jay's Team Ph:9705309118
        </p>
      </div>
    </footer>
  );
};

export default Footer;
