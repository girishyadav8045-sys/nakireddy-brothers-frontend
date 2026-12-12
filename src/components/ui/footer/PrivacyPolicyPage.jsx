import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { STORE_DETAILS } from '../../../utils/allContacts';

const PrivacyPolicyPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6 font-sans text-gray-800">
      <Helmet>
        <title>Privacy Policy | {STORE_DETAILS.brandName}</title>
        <meta name="description" content="Read the privacy policy for Sri Manikanta's Original Madugula Halwa. Learn how we collect, use, and protect your personal information." />
        <link rel="canonical" href="https://madugulahalwa.in/privacy-policy" />
      </Helmet>
      <div className="max-w-3xl mx-auto">
        {/* Main Title */}
        <header className="mb-12 border-b border-gray-100 pb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Privacy Policy</h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            At {STORE_DETAILS.brandName}, we value your privacy. This policy explains how we collect, use, and protect your personal information when you use our website.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-primary mb-4">1. Information We Collect</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>We collect information that you provide directly to us when you make a purchase, create an account, or contact us:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Personal details (Name, Email, Phone Number, Shipping Address).</li>
                <li>Transaction details (Order history, items purchased).</li>
                <li>Communication details (Customer support inquiries).</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">2. How We Use Your Information</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>Your data helps us provide a better experience:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>To process and fulfill your orders accurately.</li>
                <li>To communicate order status and delivery updates.</li>
                <li>To improve our products and services based on your feedback.</li>
                <li>To comply with legal obligations and fraud prevention.</li>
              </ul>
            </div>
          </section>

          {/* Highlight/Important Note box */}
          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-xl my-8">
            <h3 className="text-primary font-bold mb-2">Our Commitment:</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              We do not sell or share your personal information with third parties for marketing purposes. 
              Your data is used strictly for fulfilling your orders and improving your experience with us.
            </p>
          </div>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">3. Data Security</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>We employ industry-standard security measures to protect your data. Your payment information is processed through secure gateways (like Razorpay) and is never stored on our servers.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">4. Cookies & Tracking</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>
                Our website uses cookies to enhance your browsing experience, remember your cart items, and analyze site traffic. 
                You can manage cookie preferences through your browser settings.
              </p>
            </div>
          </section>
        </div>

        {/* Contact Information Section */}
        <footer className="mt-16 pt-8 border-t border-gray-100">
          <h2 className="text-xl font-bold text-primary mb-6">Privacy Support</h2>
          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
            <p className="text-gray-700 mb-4">
              If you have any questions about your data or wish to request data deletion, please contact us.
            </p>
            <div className="space-y-2 text-gray-900 font-medium">
              <p>Email: <a href={`mailto:${STORE_DETAILS.email}`} className="text-primary font-bold no-underline">{STORE_DETAILS.email}</a></p>
              <p>Phone: <span className="font-bold">{STORE_DETAILS.phone}</span></p>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-400 text-sm">
            <p>© 2026 {STORE_DETAILS.brandName}. All Rights Reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;

