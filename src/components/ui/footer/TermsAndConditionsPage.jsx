import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { STORE_DETAILS } from '../../../utils/allContacts';

const TermsAndConditionsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6 font-sans text-gray-800">
      <Helmet>
        <title>Terms & Conditions | {STORE_DETAILS.brandName}</title>
        <meta name="description" content="Read the terms and conditions for using Sri Manikanta's Original Madugula Halwa website. Pricing, payments, and governing law." />
        <link rel="canonical" href="https://madugulahalwa.in/terms-conditions" />
      </Helmet>
      <div className="max-w-3xl mx-auto">
        {/* Main Title */}
        <header className="mb-12 border-b border-gray-100 pb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Terms & Conditions</h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            Please read these terms and conditions carefully before using our website. By accessing or using any part of the site, you agree to be bound by these terms.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-primary mb-4">1. General Conditions</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>We reserve the right to refuse service to anyone for any reason at any time. You understand that your content (not including credit card information), may be transferred unencrypted.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">2. Accuracy of Information</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>We are not responsible if information made available on this site is not accurate, complete or current. The material on this site is provided for general information only.</p>
            </div>
          </section>

          {/* Highlight/Important Note box */}
          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-xl my-8">
            <h3 className="text-primary font-bold mb-2">Note on Products:</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Our products are handmade and traditional. Slight variations in weight, color, and texture are normal and 
              celebrated as a mark of authenticity.
            </p>
          </div>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">3. Pricing & Payments</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service without notice at any time.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">4. Governing Law</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>
                These Terms of Service and any separate agreements whereby we provide you Services shall be governed by 
                and construed in accordance with the laws of India.
              </p>
            </div>
          </section>
        </div>

        {/* Contact Information Section */}
        <footer className="mt-16 pt-8 border-t border-gray-100">
          <h2 className="text-xl font-bold text-primary mb-6">Legal Contact</h2>
          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
            <p className="text-gray-700 mb-4">
              For any legal inquiries regarding our terms, please contact our legal team.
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

export default TermsAndConditionsPage;

