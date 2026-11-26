'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, ChevronRight, ChevronDown, ShieldCheck, Sparkles, ShoppingBag, Search, ExternalLink } from 'lucide-react';
import { CATEGORIES_BY_SECTION } from '@/lib/data';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export default function Sidebar({ isOpen, onClose, onOpenSearch }: SidebarProps) {
  const [clothingExpanded, setClothingExpanded] = useState(true);
  const [accessoriesExpanded, setAccessoriesExpanded] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="sidebar-overlay" onClick={onClose}>
      <aside 
        className="sidebar-panel" 
        onClick={e => e.stopPropagation()}
        aria-label="Sidebar navigation"
      >
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <span className="sidebar-brand-name">ALORA</span>
            <span className="sidebar-brand-tag">CLOSET</span>
          </div>
          <button 
            type="button" 
            className="sidebar-close-btn" 
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Quick Search trigger in sidebar */}
        <div className="sidebar-search-box">
          <button 
            type="button" 
            className="sidebar-search-trigger"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
          >
            <Search size={16} />
            <span>Search dresses, shawls, accessories...</span>
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="sidebar-content">
          {/* Main Links */}
          <div className="sidebar-group">
            <Link href="/" className="sidebar-link main-link" onClick={onClose}>
              <span>Home</span>
            </Link>
            <Link href="/shop" className="sidebar-link main-link highlight" onClick={onClose}>
              <span>Discover All Products</span>
              <span className="badge-pill">Shop All</span>
            </Link>
          </div>

          <div className="sidebar-divider" />

          {/* Section 1: CLOTHING */}
          <div className="sidebar-section">
            <div 
              className="sidebar-section-title"
              onClick={() => setClothingExpanded(!clothingExpanded)}
            >
              <div className="section-title-left">
                <span className="section-badge">COLLECTION</span>
                <span className="section-heading">CLOTHING</span>
              </div>
              {clothingExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
            </div>

            {clothingExpanded && (
              <div className="sidebar-sublinks">
                <Link 
                  href="/shop?section=Clothing" 
                  className="sidebar-sublink bold-sublink"
                  onClick={onClose}
                >
                  <span>All Clothing</span>
                  <ChevronRight size={14} />
                </Link>
                {CATEGORIES_BY_SECTION.Clothing.map(cat => (
                  <Link
                    key={cat}
                    href={`/shop?category=${encodeURIComponent(cat)}`}
                    className="sidebar-sublink"
                    onClick={onClose}
                  >
                    <span>{cat}</span>
                    <span className="sublink-dot" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="sidebar-divider" />

          {/* Section 2: ACCESSORIES */}
          <div className="sidebar-section">
            <div 
              className="sidebar-section-title"
              onClick={() => setAccessoriesExpanded(!accessoriesExpanded)}
            >
              <div className="section-title-left">
                <span className="section-badge">ARTISANAL</span>
                <span className="section-heading">ACCESSORIES</span>
              </div>
              {accessoriesExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
            </div>

            {accessoriesExpanded && (
              <div className="sidebar-sublinks">
                <Link 
                  href="/shop?section=Accessories" 
                  className="sidebar-sublink bold-sublink"
                  onClick={onClose}
                >
                  <span>All Accessories</span>
                  <ChevronRight size={14} />
                </Link>
                {CATEGORIES_BY_SECTION.Accessories.map(cat => (
                  <Link
                    key={cat}
                    href={`/shop?category=${encodeURIComponent(cat)}`}
                    className="sidebar-sublink"
                    onClick={onClose}
                  >
                    <span>{cat}</span>
                    <span className="sublink-dot" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="sidebar-divider" />

          {/* Section 3: CURATED EDITS */}
          <div className="sidebar-section">
            <div className="sidebar-section-header-static">
              <span className="section-heading">CURATED EDITS</span>
            </div>
            <div className="sidebar-sublinks">
              <Link href="/shop?filter=new" className="sidebar-sublink" onClick={onClose}>
                <span>New Arrivals</span>
                <Sparkles size={14} className="gold-icon" />
              </Link>
              <Link href="/shop?filter=featured" className="sidebar-sublink" onClick={onClose}>
                <span>The Alora Signature Edit</span>
              </Link>
              <Link href="/shop?category=Festive%20Edit" className="sidebar-sublink" onClick={onClose}>
                <span>Festive & Bridal Showcase</span>
              </Link>
            </div>
          </div>

          <div className="sidebar-divider" />

          {/* Section 4: ADMIN STUDIO */}
          <div className="sidebar-admin-card">
            <div className="admin-card-inner">
              <div className="admin-card-header">
                <div className="admin-icon-box">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="admin-card-title">ADMIN STUDIO</div>
                  <div className="admin-card-desc">Store Manager & Catalog Control</div>
                </div>
              </div>
              <p className="admin-card-info">
                Secure 2-factor ID & Email OTP verification. Add, edit, or delete items across all sections.
              </p>
              <Link 
                href="/admin" 
                className="admin-login-button"
                onClick={onClose}
              >
                <span>Access Admin Panel</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>

          <div className="sidebar-divider" />

          {/* Section 5: BRAND & ASSISTANCE */}
          <div className="sidebar-section">
            <div className="sidebar-section-header-static">
              <span className="section-heading">ALORA CLIENT SERVICE</span>
            </div>
            <div className="sidebar-sublinks">
              <a 
                href="https://www.facebook.com/aloracloset.bd" 
                target="_blank" 
                rel="noreferrer"
                className="sidebar-sublink external-link"
              >
                <span>Official Facebook Page</span>
                <ExternalLink size={14} />
              </a>
              <div className="sidebar-info-row">
                <span className="info-label">Customer Support:</span>
                <span className="info-val">support@aloracloset.com</span>
              </div>
              <div className="sidebar-info-row">
                <span className="info-label">Hotline:</span>
                <span className="info-val">+880 1700-ALORA (25672)</span>
              </div>
              <div className="sidebar-info-row">
                <span className="info-label">Store Currency:</span>
                <span className="info-val">Bangladeshi Taka (BDT ৳)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <p>© 2026 ALORA CLOSET BANGLADESH. ALL RIGHTS RESERVED.</p>
        </div>
      </aside>
    </div>
  );
}
