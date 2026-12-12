import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, MessageCircle, Mail, MapPin, Truck, Award, Package, Users, Calendar, ArrowRight, CheckCircle2, Download } from 'lucide-react';
import { ThemeButton, ThemeCard } from '../components/ui/ThemeComponents';
import { SOCIAL_LINKS } from '../utils/allContacts';

const ContactPage = () => {
  return (
    <div className="bg-[#FFFDF8] font-outfit overflow-hidden">
      <Helmet>
        <title>Franchise & Contact | Sri Manikanta's Madugula Halwa Partnership</title>
        <meta name="description" content="Partner with Sri Manikanta's Original Madugula Halwa. Franchise opportunities, bulk orders, event catering. Contact us for business inquiries and sweet partnerships." />
        <link rel="canonical" href="https://madugulahalwa.in/contact" />
      </Helmet>
      
      {/* SECTION 1: HERO SECTION */}
      <section className="relative min-h-[80vh] flex items-center justify-center pt-20 px-[5%] overflow-hidden bg-background">
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>

        <div className="max-w-5xl mx-auto text-center z-10 animate-fade-up">
          <span className="text-[#D4AF37] font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Grab the Opportunity</span>
          <h2 className="text-xl md:text-2xl text-[#5D4037] font-medium mb-6">Serve Tradition That’s Pure & Healthy</h2>
          <h1 className="text-4xl md:text-7xl font-bold text-[#3E2723] mb-8 leading-tight">
            Partner With Sri Manikanta’s <br />
            <span className="text-[#D4AF37]">Original Madugula Halwa</span>
          </h1>
          <p className="text-lg md:text-xl text-[#5D4037]/80 max-w-3xl mx-auto mb-10 leading-relaxed">
            Partner with us to bring the authentic taste of Madugula Halwa to your city through premium franchise opportunities, bulk orders, and event partnerships.
          </p>
         <div className="flex flex-row gap-6 justify-center flex-wrap">
  <a href="#franchise">
    <ThemeButton className="px-10 py-4 text-lg">
      Become a Partner
    </ThemeButton>
  </a>

  <a href="#contact">
    <ThemeButton
      variant="secondary"
      className="px-10 py-4 text-lg border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white"
    >
      Contact Us Today
    </ThemeButton>
  </a>
</div>
        </div>
      </section>

      {/* SECTION 2: FRANCHISE OPPORTUNITY */}
      <section id="franchise" className="py-10 px-[5%] relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="inline-block px-4 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                Available Exclusively in Andhra Pradesh & Telangana
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-[#3E2723] mb-8 leading-tight">
                Launch Your Own <br /> Signature Halwa Outlet
              </h2>
              <p className="text-lg text-[#5D4037]/80 leading-relaxed mb-10">
                Partner with us to establish your own premium Madugula Halwa outlet. From full-scale retail stores to compact outlet models, we provide everything needed to build a successful business.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <ThemeCard className="p-8 border-[#D4AF37]/20 bg-white/60 backdrop-blur-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Award size={64} className="text-[#D4AF37]" />
                  </div>
                  <h4 className="text-[#5D4037] font-semibold mb-2">Franchise Fee</h4>
                  <p className="text-3xl font-bold text-[#D4AF37]">₹1,50,000</p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-bold text-green-600 uppercase">
                    <CheckCircle2 size={14} /> No GST Charges
                  </div>
                </ThemeCard>
                
                <ThemeCard className="p-8 border-[#D4AF37]/20 bg-white/60 backdrop-blur-sm relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Package size={64} className="text-[#D4AF37]" />
                  </div>
                  <h4 className="text-[#5D4037] font-semibold mb-2">Security Deposit</h4>
                  <p className="text-3xl font-bold text-[#D4AF37]">₹50,000</p>
                </ThemeCard> 
              </div>
            </div>
            
            <div className="lg:w-1/2 relative mt-10 lg:mt-0">
              <div className="absolute inset-0 border-2 border-[#D4AF37]/20 rounded-theme translate-x-4 translate-y-4"></div>
              <img 
                src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Franchies.webp" 
                alt="Sri Manikanta's Madugula Halwa Franchise Outlet Model" 
                loading="lazy"
                className="relative rounded-theme shadow-medium w-full h-auto object-contain bg-[#FFFDF8]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT WE PROVIDE */}
      <section className="py-10 px-[5%] bg-white/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#3E2723] mb-6">Complete Business Support</h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Branding Support",
                icon: <Award className="text-[#D4AF37]" />,
                content: "Premium LED name board, interior branding materials, professional outlet setup support, and complete visual identity."
              },
              {
                title: "Opening Day Free Stock",
                icon: <Package className="text-[#D4AF37]" />,
                content: "35–40 KG free halwa stock for inauguration. Including Sugar Cow Ghee, Organic Bellam Cow Ghee, and Honey Multi-Nut varieties."
              },
              {
                title: "Freshness Guarantee",
                icon: <Truck className="text-[#D4AF37]" />,
                content: "Minimum 30-day shelf life with proper storage instructions. Unsold stock replacement available."
              },
              {
                title: "Replacement Policy",
                icon: <CheckCircle2 className="text-[#D4AF37]" />,
                content: "Unsold sealed stock can be replaced with fresh stock at no extra cost (saleable condition, inform 3 days before expiry)."
              }
            ].map((item, idx) => (
              <ThemeCard key={idx} className="p-8 group hover:border-[#D4AF37]/40 transition-all duration-500">
                <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-[#3E2723] mb-4">{item.title}</h3>
                <p className="text-[#5D4037]/80 leading-relaxed text-sm">
                  {item.content}
                </p>
              </ThemeCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5: BULK & EVENTS */}
      <section className="py-10 px-[5%] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Bulk Orders */}
          <div className="bg-[#3E2723] text-white p-12 rounded-theme relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
            <h2 className="text-3xl font-bold mb-6">Bulk Orders for Businesses</h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              We accept premium bulk halwa orders for sweet shops, corporate gifting, retail distributors, festivals, seasonal sales, and resellers.
            </p>
            <ul className="grid grid-cols-2 gap-4 mb-10">
              {['Corporate Gifting', 'Retailers', 'Festivals', 'Resellers'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={16} className="text-[#D4AF37]" /> {item}
                </li>
              ))}
            </ul>
            <p className="text-xs italic text-white/60 mb-8">* Custom packaging and quantity options available.</p>
            <a href={SOCIAL_LINKS.whatsappLink} target="_blank" rel="noopener noreferrer">
              <ThemeButton className="w-full sm:w-auto bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-white border-none">
                Request Bulk Pricing
              </ThemeButton>
            </a>
          </div>

          {/* Events */}
          <div className="p-12 border-2 border-[#D4AF37]/20 rounded-theme bg-white">
            <h2 className="text-3xl font-bold text-[#3E2723] mb-6">Make Your Celebrations Sweeter</h2>
            <p className="text-[#5D4037]/80 mb-8">
              We provide special halwa orders for every memorable occasion, freshly prepared and delivered in premium packaging.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              {['Weddings', 'Engagements', 'Housewarming', 'Birthdays', 'Religious', 'Corporate', 'Festivals'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-background border border-[#D4AF37]/10 rounded-full text-xs font-semibold text-[#5D4037]">
                  {tag}
                </span>
              ))}
            </div>
            <a href={SOCIAL_LINKS.callLink}>
              <ThemeButton variant="secondary" className="w-full sm:w-auto border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white">
                Book For Events
              </ThemeButton>
            </a>
          </div>
          
        </div>
      </section>

      {/* SECTION 6 & 7: POLICY & RESPONSIBILITIES */}
      <section className="py-10 px-[5%] bg-[#3E2723]/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-3xl font-bold text-[#3E2723] mb-10">Transparent Delivery Support</h2>
            <div className="bg-white p-8 rounded-theme shadow-soft border-l-4 border-[#D4AF37]">
              <p className="text-[#5D4037] mb-8 font-medium">For every order, transport charges are shared equally:</p>
              <div className="flex items-center gap-12">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#D4AF37]">50%</div>
                  <div className="text-sm font-bold text-[#3E2723] uppercase mt-2">Buyer</div>
                </div>
                <div className="text-2xl text-[#D4AF37]/30">+</div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#D4AF37]">50%</div>
                  <div className="text-sm font-bold text-[#3E2723] uppercase mt-2">Seller</div>
                </div>
              </div>
              <p className="mt-8 text-sm text-[#5D4037]/60 italic">This ensures fair and smooth delivery service for all partners.</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#3E2723] mb-10">Your Role as Franchise Partner</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Outlet location setup",
                "Daily store operations",
                "Customer handling",
                "Local marketing",
                "Sales management"
              ].map((role, i) => (
                <div key={i} className="flex items-center gap-4 bg-white p-5 rounded-xl border border-black/5 shadow-sm group hover:border-[#D4AF37]/30 transition-all">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="font-semibold text-[#3E2723] text-sm">{role}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 8: FINAL CONTACT CTA */}
      <section id="contact" className="py-10 px-[5%] relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-12 md:p-20 shadow-medium border-2 border-[#D4AF37] relative overflow-hidden group text-center">
            {/* Shimmer Effect */}
            <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] group-hover:left-[200%] transition-all duration-1000"></div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-[#3E2723] mb-6">Interested in Joining Us?</h2>
            <p className="text-lg text-[#5D4037]/80 mb-12">
              Take the next step toward building a successful premium sweets business.
            </p>
            
            <div className="grid grid-cols-3 gap-2 md:gap-6 mb-12">
              <a href={SOCIAL_LINKS.callLink} className="flex flex-col items-center gap-2 md:gap-4 p-3 md:p-6 rounded-2xl bg-[#FFFDF8] border border-black/5 hover:border-[#D4AF37] transition-all group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#D4AF37] text-white flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <Phone size={18} className="md:w-6 md:h-6" />
                </div>
                <span className="font-bold text-[#3E2723] text-[10px] md:text-base text-center leading-tight">Call Now</span>
              </a>
              <a href={SOCIAL_LINKS.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 md:gap-4 p-3 md:p-6 rounded-2xl bg-[#FFFDF8] border border-black/5 hover:border-[#D4AF37] transition-all group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-green-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <MessageCircle size={18} className="md:w-6 md:h-6" />
                </div>
                <span className="font-bold text-[#3E2723] text-[10px] md:text-base text-center leading-tight">WhatsApp Us</span>
              </a>
              <button className="flex flex-col items-center gap-2 md:gap-4 p-3 md:p-6 rounded-2xl bg-[#FFFDF8] border border-black/5 hover:border-[#D4AF37] transition-all group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#3E2723] text-white flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <Mail size={18} className="md:w-6 md:h-6" />
                </div>
                <span className="font-bold text-[#3E2723] text-[10px] md:text-base text-center leading-tight">Enquire Today</span>
              </button>
            </div>

            <div className="pt-10 border-t border-black/5">
              <p className="text-xs text-[#5D4037]/60 uppercase tracking-widest font-bold mb-4">Contact Numbers</p>
              <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                <span className="text-xl md:text-2xl font-bold text-[#3E2723]">8074662148</span>
                <span className="text-xl md:text-2xl font-bold text-[#3E2723]">7306150143</span>
                <span className="text-xl md:text-2xl font-bold text-[#3E2723]">7981200807</span>
              </div>
            </div>
            
            {/* PDF Download Link */}
            <div className="mt-12">
              <a href="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/OutletPlan.pdf" download className="inline-flex items-center gap-3 text-[#D4AF37] font-bold hover:underline">
                <Download size={20} /> Download Franchise Details PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER NOTE */}
      <footer className="py-12 bg-[#3E2723] text-center px-[5%]">
        <h3 className="text-2xl font-bold text-white mb-4">Sri Manikanta’s Original Madugula Halwa</h3>
        <p className="text-[#D4AF37] font-medium tracking-wide">
          Traditional Taste. Trusted Quality. Profitable Opportunity.
        </p>
      </footer>

    </div>
  );
};

export default ContactPage;
