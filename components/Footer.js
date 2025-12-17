import { useState } from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const [isQuickLinksOpen, setIsQuickLinksOpen] = useState(false);
  const [isFollowUsOpen, setIsFollowUsOpen] = useState(false);

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Top Section */}
        <div className={styles.topSection}>
          {/* Left Column - Be the first to know */}
          <div className={styles.newsletterSection}>
            <h2 className={styles.newsletterHeading}>BE THE FIRST TO KNOW</h2>
            <p className={styles.newsletterDescription}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. this is simply dummy text.</p>
            <div className={styles.subscribeForm}>
              <input
                type="email"
                placeholder="Enter your e-mail..."
                className={styles.emailInput}
              />
              <button className={styles.subscribeButton}>SUBSCRIBE</button>
            </div>
          </div>

          {/* Right Column - Contact & Currency */}
          <div className={styles.contactCurrencySection}>
            {/* Contact Us */}
            <div className={styles.contactSection}>
              <h3 className={styles.sectionHeading}>CALL US</h3>
              <div className={styles.contactInfo}>
                <a href="tel:+442211335360" className={styles.contactLink}>+44 221 133 5360</a>
                <span className={styles.contactSeparator}></span>
                <a href="mailto:customercare@mettamuse.com" className={styles.contactLink}>customercare@mettamuse.com</a>
              </div>
            </div>

            {/* Currency */}
            <div className={styles.currencySection}>
              <h3 className={styles.sectionHeading}>CURRENCY</h3>
              <div className={styles.currencySelector}>
                <div className={styles.flagIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="12" fill="#B22234"/>
                    <rect x="0" y="0" width="24" height="3.43" fill="#FFFFFF"/>
                    <rect x="0" y="6.86" width="24" height="3.43" fill="#FFFFFF"/>
                    <rect x="0" y="13.71" width="24" height="3.43" fill="#FFFFFF"/>
                    <rect x="0" y="0" width="10" height="7.71" fill="#3C3B6E"/>
                    <circle cx="5" cy="2.57" r="0.4" fill="#FFFFFF"/>
                    <circle cx="7" cy="2.57" r="0.4" fill="#FFFFFF"/>
                    <circle cx="5" cy="3.86" r="0.4" fill="#FFFFFF"/>
                    <circle cx="7" cy="3.86" r="0.4" fill="#FFFFFF"/>
                    <circle cx="5" cy="5.14" r="0.4" fill="#FFFFFF"/>
                    <circle cx="7" cy="5.14" r="0.4" fill="#FFFFFF"/>
                  </svg>
                </div>
                <span className={styles.currencyBullet}></span>
                <span className={styles.currencyText}>USD</span>
              </div>
              <p className={styles.currencyNote}>Transactions will be completed in Euros and a currency reference is available on hover.</p>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className={styles.divider}></div>

        {/* Bottom Section */}
        <div className={styles.bottomSection}>
          {/* Column 1 - Brand Links */}
          <div className={styles.brandColumn}>
            {/* Desktop Heading */}
            <h2 className={styles.brandName}>mettā muse</h2>
            {/* Mobile Toggle */}
            <button 
              className={styles.mobileToggle}
              onClick={() => setIsBrandOpen(!isBrandOpen)}
              aria-expanded={isBrandOpen}
            >
              <h2 className={styles.brandName}>mettā muse</h2>
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 12 8" 
                fill="none"
                className={isBrandOpen ? styles.chevron : styles.chevronOpen}
              >
                <path d="M1 1L6 6L11 1" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <nav className={`${styles.brandLinks} ${isBrandOpen ? styles.open : ''}`}>
              <a href="/about" className={styles.footerLink}>About Us</a>
              <a href="/stories" className={styles.footerLink}>Stories</a>
              <a href="/artisans" className={styles.footerLink}>Artisans</a>
              <a href="/boutiques" className={styles.footerLink}>Boutiques</a>
              <a href="/contact" className={styles.footerLink}>Contact Us</a>
              <a href="/eu-compliance" className={styles.footerLink}>EU Compliances Docs</a>
            </nav>
          </div>

          {/* Column 2 - Quick Links */}
          <div className={styles.quickLinksColumn}>
            {/* Desktop Heading */}
            <h3 className={styles.sectionHeading}>QUICK LINKS</h3>
            {/* Mobile Toggle */}
            <button 
              className={styles.mobileToggle}
              onClick={() => setIsQuickLinksOpen(!isQuickLinksOpen)}
              aria-expanded={isQuickLinksOpen}
            >
              <h3 className={styles.sectionHeading}>QUICK LINKS</h3>
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 12 8" 
                fill="none"
                className={isQuickLinksOpen ? styles.chevron : styles.chevronOpen}
              >
                <path d="M1 1L6 6L11 1" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <nav className={`${styles.quickLinks} ${isQuickLinksOpen ? styles.open : ''}`}>
              <a href="/orders" className={styles.footerLink}>Orders & Shipping</a>
              <a href="/seller" className={styles.footerLink}>Join/Login as a Seller</a>
              <a href="/payment" className={styles.footerLink}>Payment & Pricing</a>
              <a href="/returns" className={styles.footerLink}>Return & Refunds</a>
              <a href="/faqs" className={styles.footerLink}>FAQs</a>
              <a href="/privacy" className={styles.footerLink}>Privacy Policy</a>
              <a href="/terms" className={styles.footerLink}>Terms & Conditions</a>
            </nav>
          </div>

          {/* Column 3 - Follow Us & Payment */}
          <div className={styles.followPaymentColumn}>
            {/* Follow Us */}
            <div className={styles.followSection}>
              {/* Desktop Heading */}
              <h3 className={styles.sectionHeading}>FOLLOW US</h3>
              {/* Desktop Social Icons */}
              <div className={styles.socialIcons}>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
                  <img src="/Insta.svg" alt="Instagram" width="32" height="32" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                  <img src="/linkdin.svg" alt="LinkedIn" width="32" height="32" />
                </a>
              </div>
              {/* Mobile Toggle */}
              <button 
                className={styles.mobileToggle}
                onClick={() => setIsFollowUsOpen(!isFollowUsOpen)}
                aria-expanded={isFollowUsOpen}
              >
                <h3 className={styles.sectionHeading}>FOLLOW US</h3>
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 12 8" 
                  fill="none"
                  className={isFollowUsOpen ? styles.chevron : styles.chevronOpen}
                >
                  <path d="M1 1L6 6L11 1" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {/* Mobile Social Icons Wrapper */}
              <div className={`${styles.socialIconsWrapper} ${isFollowUsOpen ? styles.open : ''}`}>
                <div className={styles.socialIcons}>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
                    <img src="/Insta.svg" alt="Instagram" width="32" height="32" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                    <img src="/linkdin.svg" alt="LinkedIn" width="32" height="32" />
                  </a>
                </div>
              </div>
            </div>

            {/* mettā muse Accepts */}
            <div className={styles.paymentSection}>
              <h3 className={styles.paymentHeading}>mettā muse <span className={styles.acceptsText}>ACCEPTS</span></h3>
              <div className={styles.paymentMethods}>
                <div className={styles.paymentIcon}>
                  <img src="/mcard-icon.svg" alt="Mastercard" width="56" height="35" />
                </div>
                <div className={styles.paymentIcon}>
                  <img src="/pcard-icon.svg" alt="PayPal" width="56" height="35" />
                </div>
                <div className={styles.paymentIcon}>
                  <img src="/amex-icon.svg" alt="AMEX" width="56" height="35" />
                </div>
                <div className={styles.paymentIcon}>
                  <img src="/pay-icon.svg" alt="Apple Pay" width="56" height="35" />
                </div>
                <div className={styles.paymentIcon}>
                  <img src="/pay2-icon.svg" alt="Shop Pay" width="56" height="35" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          <p>Copyright © 2023 mettamuse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

