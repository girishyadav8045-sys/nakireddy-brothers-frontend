import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { STORE_DETAILS } from '../../../utils/allContacts';

const ShippingPolicyPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6 font-sans text-gray-800">
      <Helmet>
        <title>Shipping & Delivery Policy | {STORE_DETAILS.brandName}</title>
        <meta name="description" content="Learn about shipping timelines, delivery charges, and order tracking for Sri Manikanta's Original Madugula Halwa. Free delivery on bulk orders." />
        <link rel="canonical" href="https://madugulahalwa.in/shipping-policy" />
      </Helmet>
      <div className="max-w-3xl mx-auto">
        {/* Main Title */}
        <header className="mb-12 border-b border-gray-100 pb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Shipping & Delivery Policy</h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            We are committed to delivering the authentic taste of Madugula Halwa to your doorstep. 
            Please review our shipping policies to understand our delivery process and timelines.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-primary mb-4">1. Processing Time</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>Since our halwa is prepared fresh in batches to ensure quality:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Orders are typically processed and packed within 24-48 hours.</li>
                <li>Fresh batches are prepared daily to ensure you receive the highest quality product.</li>
                <li>You will receive a notification once your order has been dispatched.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">2. Delivery Timelines</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>Our delivery partners strive to reach you as quickly as possible:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Major Cities:</strong> 3-5 business days from the date of dispatch.</li>
                <li><strong>Rest of India:</strong> 5-8 business days from the date of dispatch.</li>
                <li><strong>Note:</strong> Timelines may vary during festivals, public holidays, or extreme weather conditions.</li>
              </ul>
            </div>
          </section>

          {/* Highlight/Important Note box */}
          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-xl my-8">
            <h3 className="text-primary font-bold mb-2">Freshness Guarantee:</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              We use food-grade, vacuum-sealed packaging to ensure that your halwa stays fresh and flavorful during transit. 
              Our traditional preparation methods ensure a naturally long shelf life without compromising on taste.
            </p>
          </div>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">3. Shipping Charges</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>
                Shipping costs are calculated at checkout based on the weight of the products and the delivery location. 
                Keep an eye out for special "Free Shipping" offers on bulk orders!
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4">4. Order Tracking</h2>
            <div className="text-gray-600 leading-relaxed space-y-3">
              <p>
                Once your order is shipped, we will share a tracking ID via Email/SMS. 
                You can use this ID on our courier partner's website to monitor your package's journey.
              </p>
            </div>
          </section>
        </div>

        {/* Contact Information Section */}
        <footer className="mt-16 pt-8 border-t border-gray-100">
          <h2 className="text-xl font-bold text-primary mb-6">Delivery Support</h2>
          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
            <p className="text-gray-700 mb-4">
              Having trouble with your delivery? Our logistics team is here to assist you.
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

export default ShippingPolicyPage;


