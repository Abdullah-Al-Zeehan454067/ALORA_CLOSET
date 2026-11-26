'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ShieldCheck, ShoppingBag, Truck, CreditCard, Smartphone, Banknote, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { money } from '@/lib/data';

const BANGLADESH_DIVISIONS = [
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Rangpur',
  'Mymensingh',
];

export default function CheckoutPage() {
  const { items, subtotal, totalCount, clearCart } = useCart();

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState('Dhaka');
  const [district, setDistrict] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // Delivery & Payment
  const [deliveryArea, setDeliveryArea] = useState<'inside_dhaka' | 'outside_dhaka'>('inside_dhaka');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'card'>('cod');
  const [bkashTrxId, setBkashTrxId] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMsg, setPromoMsg] = useState('');

  // Order Placement
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<any | null>(null);

  // Delivery calculation
  const freeDeliveryThreshold = 10000;
  const isFreeDelivery = subtotal >= freeDeliveryThreshold;
  const deliveryFee = isFreeDelivery 
    ? 0 
    : deliveryArea === 'inside_dhaka' ? 80 : 150;

  const totalAmount = Math.max(0, subtotal - discount + deliveryFee);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'ALORA10') {
      const discountVal = Math.round(subtotal * 0.1);
      setDiscount(discountVal);
      setPromoMsg(`Promo code ALORA10 applied! 10% off (${money(discountVal)})`);
    } else {
      setPromoMsg('Invalid promotional voucher code.');
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phone.trim() || !streetAddress.trim() || !district.trim()) {
      alert('Please fill in all required shipping address fields.');
      return;
    }

    if (paymentMethod === 'bkash' && !bkashTrxId.trim()) {
      alert('Please enter your bKash / Nagad Transaction ID.');
      return;
    }

    setIsSubmitting(true);

    const generatedOrderId = 'ALR-' + Math.floor(100000 + Math.random() * 900000);
    const orderRecord = {
      orderId: generatedOrderId,
      createdAt: new Date().toISOString(),
      customer: {
        fullName,
        phone,
        email,
        division,
        district,
        streetAddress,
        notes: orderNotes,
      },
      items: items.map(i => ({
        id: i.product.id,
        name: i.product.name,
        section: i.product.section,
        category: i.product.category,
        size: i.size,
        quantity: i.quantity,
        price: i.product.price,
      })),
      subtotal,
      discount,
      deliveryFee,
      totalAmount,
      paymentMethod,
      bkashTrxId: paymentMethod === 'bkash' ? bkashTrxId : null,
      status: 'Pending Confirmation',
    };

    // Store in localStorage for admin order viewing
    try {
      const existingOrdersRaw = localStorage.getItem('alora_orders_v1');
      const existingOrders = existingOrdersRaw ? JSON.parse(existingOrdersRaw) : [];
      existingOrders.unshift(orderRecord);
      localStorage.setItem('alora_orders_v1', JSON.stringify(existingOrders));
    } catch (e) {
      console.warn('Could not save order locally', e);
    }

    setTimeout(() => {
      clearCart();
      setIsSubmitting(false);
      setOrderConfirmed(orderRecord);
    }, 1000);
  };

  // Order Success Screen
  if (orderConfirmed) {
    return (
      <main className="order-confirmation-page">
        <div className="confirmation-card">
          <div className="confirmation-icon">
            <CheckCircle2 size={64} className="gold-icon" />
          </div>
          <span className="eyebrow">ORDER CONFIRMATION</span>
          <h1 className="confirmation-title">Thank you for your order</h1>
          <p className="confirmation-text">
            Your bespoke Alora Closet order has been received. Our concierge will contact you on <strong>{orderConfirmed.customer.phone}</strong> to confirm dispatch details.
          </p>

          <div className="order-receipt-box">
            <div className="receipt-row header">
              <span>ORDER REFERENCE:</span>
              <strong>{orderConfirmed.orderId}</strong>
            </div>
            <div className="receipt-row">
              <span>Date:</span>
              <span>{new Date(orderConfirmed.createdAt).toLocaleDateString('en-GB')}</span>
            </div>
            <div className="receipt-row">
              <span>Delivery To:</span>
              <span>{orderConfirmed.customer.fullName}, {orderConfirmed.customer.district}, {orderConfirmed.customer.division}</span>
            </div>
            <div className="receipt-row">
              <span>Payment Mode:</span>
              <span className="highlight-text">
                {orderConfirmed.paymentMethod === 'cod' 
                  ? 'Cash on Delivery (BDT)' 
                  : orderConfirmed.paymentMethod === 'bkash' 
                    ? `bKash / Nagad (Trx: ${orderConfirmed.bkashTrxId})` 
                    : 'Credit / Debit Card (Sandbox)'}
              </span>
            </div>

            <div className="receipt-divider" />

            <div className="receipt-items-list">
              {orderConfirmed.items.map((item: any, idx: number) => (
                <div key={idx} className="receipt-item">
                  <span>{item.name} ({item.size}) x {item.quantity}</span>
                  <span>{money(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="receipt-divider" />

            <div className="receipt-row">
              <span>Subtotal:</span>
              <span>{money(orderConfirmed.subtotal)}</span>
            </div>
            {orderConfirmed.discount > 0 && (
              <div className="receipt-row">
                <span>Voucher Discount:</span>
                <span>-{money(orderConfirmed.discount)}</span>
              </div>
            )}
            <div className="receipt-row">
              <span>Delivery Charge:</span>
              <span>{orderConfirmed.deliveryFee === 0 ? 'FREE' : money(orderConfirmed.deliveryFee)}</span>
            </div>
            <div className="receipt-row total">
              <strong>Total Amount:</strong>
              <strong>{money(orderConfirmed.totalAmount)}</strong>
            </div>
          </div>

          <div className="confirmation-actions">
            <Link href="/" className="btn dark">
              RETURN TO HOMEPAGE
            </Link>
            <Link href="/shop" className="btn">
              EXPLORE MORE PIECES
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Empty Cart State
  if (items.length === 0) {
    return (
      <main className="checkout-empty-page">
        <div className="center">
          <ShoppingBag size={54} strokeWidth={1.2} />
          <h2 className="heading">Your Shopping Bag is Empty</h2>
          <p>Please select pieces from our collections before proceeding to checkout.</p>
          <Link href="/shop" className="btn dark">
            VIEW THE COLLECTION
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-header">
        <Link href="/shop" className="back-link">
          <ArrowLeft size={16} />
          <span>Continue Shopping</span>
        </Link>
        <span className="eyebrow">ALORA CLOSET · SECURE CHECKOUT</span>
      </div>

      <div className="checkout-grid">
        {/* Left: Customer Info & Shipping & Payment */}
        <div className="checkout-form-column">
          <form onSubmit={handleSubmitOrder}>
            {/* 1. Contact Details */}
            <div className="checkout-section-box">
              <h3 className="section-step-title">
                <span className="step-num">1</span> Customer Contact Information
              </h3>
              <div className="form-row-2">
                <label className="form-field-wrap">
                  <span className="field-label">Full Name *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Farzana Chowdhury"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="field-input"
                  />
                </label>

                <label className="form-field-wrap">
                  <span className="field-label">Phone Number (Bangladeshi Mobile) *</span>
                  <input
                    type="tel"
                    required
                    placeholder="017XXXXXXXX"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="field-input"
                  />
                </label>
              </div>

              <label className="form-field-wrap">
                <span className="field-label">Email Address (for order tracking)</span>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="field-input"
                />
              </label>
            </div>

            {/* 2. Shipping Address */}
            <div className="checkout-section-box">
              <h3 className="section-step-title">
                <span className="step-num">2</span> Shipping Destination in Bangladesh
              </h3>

              <div className="form-row-2">
                <label className="form-field-wrap">
                  <span className="field-label">Division *</span>
                  <select
                    value={division}
                    onChange={e => setDivision(e.target.value)}
                    className="field-input"
                  >
                    {BANGLADESH_DIVISIONS.map(div => (
                      <option key={div} value={div}>{div} Division</option>
                    ))}
                  </select>
                </label>

                <label className="form-field-wrap">
                  <span className="field-label">District / City / Thana *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dhanmondi, Dhaka"
                    value={district}
                    onChange={e => setDistrict(e.target.value)}
                    className="field-input"
                  />
                </label>
              </div>

              <label className="form-field-wrap">
                <span className="field-label">Street Address / House / Flat Number *</span>
                <textarea
                  required
                  rows={3}
                  placeholder="House #, Road #, Sector, Area details..."
                  value={streetAddress}
                  onChange={e => setStreetAddress(e.target.value)}
                  className="field-input"
                />
              </label>

              {/* Delivery Zone selection */}
              <div className="delivery-zone-picker">
                <span className="field-label">Select Delivery Region:</span>
                <div className="delivery-options-grid">
                  <label className={`delivery-choice ${deliveryArea === 'inside_dhaka' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="deliveryZone"
                      checked={deliveryArea === 'inside_dhaka'}
                      onChange={() => setDeliveryArea('inside_dhaka')}
                    />
                    <div>
                      <div className="choice-title">Inside Dhaka Metropolitan</div>
                      <div className="choice-sub">Delivery in 24 - 48 Hours ({isFreeDelivery ? 'FREE' : '৳80'})</div>
                    </div>
                  </label>

                  <label className={`delivery-choice ${deliveryArea === 'outside_dhaka' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="deliveryZone"
                      checked={deliveryArea === 'outside_dhaka'}
                      onChange={() => setDeliveryArea('outside_dhaka')}
                    />
                    <div>
                      <div className="choice-title">Outside Dhaka / Nationwide</div>
                      <div className="choice-sub">Delivery in 3 - 5 Days ({isFreeDelivery ? 'FREE' : '৳150'})</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* 3. Payment Method */}
            <div className="checkout-section-box">
              <h3 className="section-step-title">
                <span className="step-num">3</span> Payment Option
              </h3>

              <div className="payment-options-list">
                {/* Cash on Delivery */}
                <label className={`payment-option-card ${paymentMethod === 'cod' ? 'active' : ''}`}>
                  <div className="payment-header-row">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <div className="payment-title-group">
                      <Banknote size={18} />
                      <strong>Cash on Delivery (COD)</strong>
                    </div>
                    <span className="payment-badge">Most Popular</span>
                  </div>
                  <p className="payment-desc">
                    Pay with cash when your parcel is delivered to your doorstep anywhere in Bangladesh.
                  </p>
                </label>

                {/* bKash / Nagad */}
                <label className={`payment-option-card ${paymentMethod === 'bkash' ? 'active' : ''}`}>
                  <div className="payment-header-row">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'bkash'}
                      onChange={() => setPaymentMethod('bkash')}
                    />
                    <div className="payment-title-group">
                      <Smartphone size={18} />
                      <strong>bKash / Nagad Mobile Banking</strong>
                    </div>
                  </div>
                  <div className="payment-desc">
                    <p>Send BDT amount via bKash / Nagad to our Merchant / Studio Account: <strong>01700-ALORA (25672)</strong></p>
                    {paymentMethod === 'bkash' && (
                      <div className="bkash-input-box">
                        <label>
                          <span>Enter bKash / Nagad Transaction ID (TrxID) *:</span>
                          <input
                            type="text"
                            placeholder="e.g. 9K72B8XQ1"
                            value={bkashTrxId}
                            onChange={e => setBkashTrxId(e.target.value)}
                            className="field-input"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                </label>

                {/* Online Card */}
                <label className={`payment-option-card ${paymentMethod === 'card' ? 'active' : ''}`}>
                  <div className="payment-header-row">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    <div className="payment-title-group">
                      <CreditCard size={18} />
                      <strong>Visa / Mastercard / Amex</strong>
                    </div>
                    <span className="payment-badge test">Test Sandbox</span>
                  </div>
                  <p className="payment-desc">
                    Secure 128-bit encrypted checkout. (Gateway integration test mode for development).
                  </p>
                </label>
              </div>
            </div>

            {/* Special Instructions */}
            <div className="checkout-section-box">
              <label className="form-field-wrap">
                <span className="field-label">Special Notes / Bespoke Measurements</span>
                <textarea
                  rows={2}
                  placeholder="Add any specific fitting instructions, custom sleeves, or delivery notes..."
                  value={orderNotes}
                  onChange={e => setOrderNotes(e.target.value)}
                  className="field-input"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="place-order-btn"
            >
              <span>{isSubmitting ? 'PROCESSING YOUR ORDER…' : `PLACE ORDER · ${money(totalAmount)}`}</span>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>

        {/* Right: Order Summary */}
        <aside className="checkout-summary-column">
          <div className="summary-sticky-card">
            <h3 className="summary-card-title">Order Summary ({totalCount} items)</h3>

            <div className="summary-items-list">
              {items.map(item => (
                <div key={item.itemId} className="summary-item-row">
                  <div className="summary-item-img">
                    <img src={item.product.image} alt={item.product.name} />
                    <span className="summary-item-qty">{item.quantity}</span>
                  </div>
                  <div className="summary-item-details">
                    <h5 className="summary-item-name">{item.product.name}</h5>
                    <span className="summary-item-meta">{item.product.section} · Size: {item.size}</span>
                  </div>
                  <div className="summary-item-price">
                    {money(item.product.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code Box */}
            <form onSubmit={applyPromo} className="promo-code-form">
              <input
                type="text"
                placeholder="Promo voucher (e.g. ALORA10)"
                value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
                className="promo-input"
              />
              <button type="submit" className="promo-btn">Apply</button>
            </form>
            {promoMsg && <div className="promo-feedback">{promoMsg}</div>}

            <div className="summary-divider" />

            {/* Pricing Breakdown */}
            <div className="summary-totals-table">
              <div className="totals-row">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="totals-row discount">
                  <span>Promotional Savings</span>
                  <span>-{money(discount)}</span>
                </div>
              )}
              <div className="totals-row">
                <span>
                  Delivery ({deliveryArea === 'inside_dhaka' ? 'Inside Dhaka' : 'Nationwide'})
                </span>
                <span>{deliveryFee === 0 ? 'COMPLIMENTARY' : money(deliveryFee)}</span>
              </div>

              <div className="summary-divider" />

              <div className="totals-row grand-total">
                <strong>Total (BDT)</strong>
                <strong className="grand-price">{money(totalAmount)}</strong>
              </div>
            </div>

            <div className="summary-assurances">
              <div className="assurance-line">
                <ShieldCheck size={16} />
                <span>100% Genuine Alora Handcrafted Ensembles</span>
              </div>
              <div className="assurance-line">
                <Truck size={16} />
                <span>Insured Nationwide Delivery Across Bangladesh</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
