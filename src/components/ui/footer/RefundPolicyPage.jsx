import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { STORE_DETAILS } from '../../../utils/allContacts';

const RefundPolicyPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6 font-sans text-gray-800">
      <Helmet>
        <title>Return & Refund Policy | {STORE_DETAILS.brandName}</title>
        <meta name="description" content="Read the return and refund policy for Sri Manikanta's Original Madugula Halwa. Learn about order cancellation, refund eligibility, and our refund process." />
        <link rel="canonical" href="https://madugulahalwa.in/refund-policy" />
      </Helmet>
      <div className="max-w-3xl mx-auto">
        {/* Main Title */}
        <header className="mb-12 border-b border-gray-100 pb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary  mb-4">Return & Refund Policy</h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            At {STORE_DETAILS.brandName}, we take pride in the quality and freshness of our traditional Madugula Halwa. 
            Please read our policy carefully to understand how we handle returns and refunds.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-primary mb-4">1. Order Cancellation</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>We understand plans can change. You can cancel your order under the following conditions:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Cancellations are accepted only if requested before the order is dispatched.</li>
                <li>Once the order has been handed over to our courier partner, it cannot be canceled.</li>
                <li>To cancel, please contact our support team immediately with your Order ID.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">2. Refund Eligibility</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>Refunds are processed only in specific cases to ensure fairness and quality control:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Damaged on Arrival:</strong> If the product is received in a damaged condition.</li>
                <li><strong>Incorrect Order:</strong> If the product delivered does not match your order.</li>
                <li><strong>Quality Concerns:</strong> If there is a verified quality issue with the batch.</li>
              </ul>
            </div>
          </section>

          {/* Highlight/Important Note box */}
          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-xl my-8">
            <h3 className="text-primary font-bold mb-2">Important Note:</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              As we deal with perishable food products, we do not accept returns once a product has been delivered and opened, 
              except in cases of damage or incorrect delivery. This is to maintain the highest hygiene standards for all our customers.
            </p>
          </div>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">3. Refund Process</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>If your refund is approved, here is what to expect:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>The refund will be initiated within 2-3 business days of approval.</li>
                <li>The amount will be credited back to the original payment method (Card, UPI, or Bank Account).</li>
                <li>It may take an additional 5-7 business days for the amount to reflect in your account, depending on your bank.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">4. Shipping & Delivery</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>
                Shipping charges are non-refundable in cases where the delivery was attempted but failed due to 
                incorrect address or unavailability of the recipient.
              </p>
            </div>
          </section>
        </div>

        {/* Contact Information Section */}
        <footer className="mt-16 pt-8 border-t border-gray-100">
          <h2 className="text-xl font-bold text-primary mb-6">Contact Us</h2>
          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
            <p className="text-gray-700 mb-4">
              If you have any questions or need assistance with a refund, our team is here to help.
            </p>
            <div className="space-y-2 text-gray-900 font-medium">
              <p>Email: <a href={`mailto:${STORE_DETAILS.email}`} className="text-primary font-bold no-underline">{STORE_DETAILS.email}</a></p>
              <p>Phone: <span className="font-bold">{STORE_DETAILS.phone}</span></p>
              <p>Address: <span className="font-bold">{STORE_DETAILS.address}</span></p>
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

export default RefundPolicyPage;


