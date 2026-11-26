'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, Search, ShoppingBag, ShieldCheck, X } from 'lucide-react';
import { useCart } from '@/lib/cart';

interface NavbarProps {
  onOpenSidebar: () => void;
  onOpenSearch: () => void;
}

export default function Navbar({ onOpenSidebar, onOpenSearch }: NavbarProps) {
  const { totalCount, openCart } = useCart();

  return (
    <header className="site-header">
      {/* Top Announcement Bar */}
      <div className="announcement-bar">
        <span>ALORA CLOSET · A STUDY IN TIMELESS SOUTH ASIAN ELEGANCE</span>
        <span className="announcement-divider">|</span>
        <span>COMPLIMENTARY SHIPPING ACROSS BANGLADESH OVER ৳10,000</span>
      </div>

      {/* Main Navigation Bar */}
      <div className="nav-container">
        {/* Left: Menu & Direct Section Links */}
        <div className="nav-left">
          <button 
            type="button" 
            className="menu-toggle-btn" 
            onClick={onOpenSidebar}
            aria-label="Open navigation menu"
          >
            <Menu size={19} />
            <span className="menu-btn-text">MENU</span>
          </button>

          <nav className="desktop-nav-links">
            <Link href="/shop" className="nav-link">Shop All</Link>
            <Link href="/shop?section=Clothing" className="nav-link">Clothing</Link>
            <Link href="/shop?section=Accessories" className="nav-link">Accessories</Link>
            <Link href="/shop?category=Festive%20Edit" className="nav-link">Festive Edit</Link>
          </nav>
        </div>

        {/* Center: Brand Logo */}
        <div className="nav-center">
          <Link href="/" className="brand-logo">
            <span className="brand-title">ALORA</span>
            <span className="brand-subtitle">CLOSET</span>
          </Link>
        </div>

        {/* Right: Search, Admin, Cart Bag */}
        <div className="nav-right">
          <button 
            type="button" 
            className="nav-icon-btn" 
            onClick={onOpenSearch} 
            title="Search collection"
            aria-label="Search collection"
          >
            <Search size={19} />
            <span className="desktop-only-text">SEARCH</span>
          </button>

          <Link href="/admin" className="nav-icon-btn admin-portal-btn" title="Admin Studio">
            <ShieldCheck size={18} />
            <span className="desktop-only-text">ADMIN</span>
          </Link>

          <button 
            type="button" 
            className="nav-icon-btn bag-btn" 
            onClick={openCart} 
            title="Shopping bag"
            aria-label="Shopping bag"
          >
            <div className="bag-icon-wrapper">
              <ShoppingBag size={20} />
              {totalCount > 0 && (
                <span className="bag-badge">{totalCount}</span>
              )}
            </div>
            <span className="desktop-only-text">BAG {totalCount > 0 && `(${totalCount})`}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
