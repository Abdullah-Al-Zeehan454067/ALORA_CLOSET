'use client';

import React from 'react';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { money } from '@/lib/data';

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeFromCart, subtotal, totalCount } = useCart();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 10000;
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <div className="cart-drawer-overlay" onClick={closeCart}>
      <aside 
        className="cart-drawer-panel"
        onClick={e => e.stopPropagation()}
        aria-label="Shopping Cart Drawer"
      >
        {/* Drawer Header */}
        <div className="cart-drawer-header">
          <div className="cart-header-title">
            <ShoppingBag size={20} />
            <span>YOUR SHOPPING BAG ({totalCount})</span>
          </div>
          <button 
            type="button" 
            className="cart-close-btn" 
            onClick={closeCart}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="cart-shipping-banner">
          {amountNeeded === 0 ? (
            <div className="shipping-qualify-text">
              ✨ <strong>Congratulations!</strong> You qualify for Complimentary Shipping across Bangladesh!
            </div>
          ) : (
            <div className="shipping-qualify-text">
              Add <strong>{money(amountNeeded)}</strong> more to receive <strong>Complimentary Nationwide Delivery</strong>
            </div>
          )}
          <div className="shipping-progress-track">
            <div 
              className="shipping-progress-fill" 
              style={{ width: `${progressPercent}%` }} 
            />
          </div>
        </div>

        {/* Items List */}
        <div className="cart-items-container">
          {items.length === 0 ? (
            <div className="cart-empty-state">
              <div className="empty-icon-box">
                <ShoppingBag size={48} strokeWidth={1.2} />
              </div>
              <h3 className="empty-title">Your shopping bag is empty</h3>
              <p className="empty-subtitle">
                Explore our curated ensembles and handcrafted accessories to begin your bespoke wardrobe.
              </p>
              <Link 
                href="/shop" 
                className="btn dark" 
                onClick={closeCart}
              >
                DISCOVER THE COLLECTION
              </Link>
            </div>
          ) : (
            <div className="cart-items-list">
              {items.map(item => (
                <div key={item.itemId} className="cart-item-row">
                  <div className="cart-item-image-box">
                    <img src={item.product.image} alt={item.product.name} />
                  </div>

                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <div>
                        <span className="cart-item-section">{item.product.section} · {item.product.category}</span>
                        <h4 className="cart-item-name">
                          <Link href={`/product/${item.product.id}`} onClick={closeCart}>
                            {item.product.name}
                          </Link>
                        </h4>
                        <div className="cart-item-size">Size: <strong>{item.size}</strong></div>
                      </div>
                      <button 
                        type="button" 
                        className="cart-item-remove-btn"
                        onClick={() => removeFromCart(item.itemId)}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="cart-item-bottom">
                      <div className="cart-qty-controls">
                        <button 
                          type="button" 
                          onClick={() => updateQuantity(item.itemId, -1)}
                          disabled={item.quantity <= 1}
                          className="qty-btn"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button 
                          type="button" 
                          onClick={() => updateQuantity(item.itemId, 1)}
                          className="qty-btn"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="cart-item-price">
                        {money(item.product.price * item.quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer with Checkout */}
        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-line">
              <span>Estimated Subtotal</span>
              <span className="summary-amount">{money(subtotal)}</span>
            </div>
            <p className="cart-tax-note">
              Taxes included. Delivery charges calculated during checkout.
            </p>

            <Link 
              href="/checkout" 
              className="checkout-action-btn"
              onClick={closeCart}
            >
              <span>PROCEED TO SECURE CHECKOUT</span>
              <ArrowRight size={18} />
            </Link>

            <div className="cart-trust-badges">
              <span>🔒 100% Authentic Fabric Guarantee</span>
              <span>•</span>
              <span>Cash on Delivery Available</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
