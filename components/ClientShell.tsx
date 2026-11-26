'use client';

import React, { useState } from 'react';
import { CartProvider } from '@/lib/cart';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import CartDrawer from './CartDrawer';
import SearchModal from './SearchModal';
import Footer from './Footer';

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <CartProvider>
      <div className="site-wrapper">
        <Navbar 
          onOpenSidebar={() => setIsSidebarOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        <CartDrawer />

        <SearchModal 
          isOpen={isSearchOpen} 
          onClose={() => setIsSearchOpen(false)} 
        />

        <div className="site-content">
          {children}
        </div>

        <Footer />
      </div>
    </CartProvider>
  );
}
