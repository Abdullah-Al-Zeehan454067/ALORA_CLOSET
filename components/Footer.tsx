'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="luxury-footer">
      <div className="footer-top-grid">
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <Link href="/" className="footer-brand">
            <span className="footer-brand-title">ALORA</span>
            <span className="footer-brand-subtitle">CLOSET</span>
          </Link>
          <p className="footer-tagline">
            Curated for the art of dressing with quiet confidence and timeless South Asian grandeur.
          </p>
          <div className="footer-social-row">
            <a 
              href="https://www.facebook.com/aloracloset.bd" 
              target="_blank" 
              rel="noreferrer" 
              className="social-btn"
            >
              <span>Visit Official Facebook</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Collections Column */}
        <div className="footer-col">
          <h4 className="footer-heading">CLOTHING</h4>
          <ul className="footer-links">
            <li><Link href="/shop?category=Signature%20Pret">Signature Pret</Link></li>
            <li><Link href="/shop?category=Festive%20Edit">Festive & Bridal Edit</Link></li>
            <li><Link href="/shop?category=Embroidered">Embroidered Luxury</Link></li>
            <li><Link href="/shop?category=Everyday%20Elegance">Everyday Elegance</Link></li>
            <li><Link href="/shop">All Collections</Link></li>
          </ul>
        </div>

        {/* Accessories Column */}
        <div className="footer-col">
          <h4 className="footer-heading">ACCESSORIES</h4>
          <ul className="footer-links">
            <li><Link href="/shop?category=Shawls%20%26%20Dupattas">Shawls & Jamawar</Link></li>
            <li><Link href="/shop?category=Clutches%20%26%20Bags">Embroidered Clutches</Link></li>
            <li><Link href="/shop?category=Jewellery">Heritage Jewellery</Link></li>
            <li><Link href="/shop?section=Accessories">All Accessories</Link></li>
          </ul>
        </div>

        {/* Concierge & Admin */}
        <div className="footer-col">
          <h4 className="footer-heading">CONCIERGE & STUDIO</h4>
          <ul className="footer-links">
            <li><Link href="/checkout">Order Tracking & Bag</Link></li>
            <li><a href="https://www.facebook.com/aloracloset.bd" target="_blank" rel="noreferrer">Custom Stitching Inquiry</a></li>
            <li><span className="footer-contact-info">Dhaka & Nationwide Bangladesh</span></li>
            <li className="footer-admin-link-item">
              <Link href="/admin" className="footer-admin-btn">
                <ShieldCheck size={14} />
                <span>Admin Studio Portal</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-bottom-left">
          <span>© 2026 ALORA CLOSET BANGLADESH. ALL ORIGINAL PHOTOGRAPHY & DESIGNS PRESERVED.</span>
        </div>
        <div className="footer-bottom-right">
          <span>SECURE BANGLADESH CHECKOUT · CASH ON DELIVERY · BKASH / NAGAD</span>
        </div>
      </div>
    </footer>
  );
}
