'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  KeyRound, 
  Mail, 
  Lock, 
  LogOut, 
  Plus, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  ExternalLink, 
  Sparkles, 
  Package, 
  ShoppingBag, 
  Layers, 
  Search,
  X,
  RotateCcw,
  Clock
} from 'lucide-react';
import { 
  initiateAdminLogin, 
  verifyAdminOtp, 
  resendAdminOtp, 
  getActiveAdminSession, 
  logoutAdmin,
  getAdminCredentials,
  updateAdminCredentials,
  AdminSession
} from '@/lib/admin-auth';
import { getStoredProducts, saveStoredProduct, deleteStoredProduct, resetStoredProducts } from '@/lib/products-store';
import { Product, Section, SECTIONS, CATEGORIES_BY_SECTION, money } from '@/lib/data';

// All 65 available Alora photographs
const ALL_LOOK_IMAGES = Array.from({ length: 65 }, (_, i) => 
  `/alora/look-${String(i + 1).padStart(2, '0')}.jpg`
);

export default function AdminPage() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [loading, setLoading] = useState(true);

  // Login Form States
  const [adminId, setAdminId] = useState('admin@aloracloset.com');
  const [password, setPassword] = useState('alorapremium2026');
  const [loginStep, setLoginStep] = useState<'credentials' | 'otp'>('credentials');
  const [otpInput, setOtpInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [devOtpNotification, setDevOtpNotification] = useState<string | null>(null);

  // Admin Dashboard Tabs
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'settings'>('products');

  // Product Studio State
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [filterSection, setFilterSection] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Product Modal (Add / Edit)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [modalFeedback, setModalFeedback] = useState('');

  // Orders State
  const [orders, setOrders] = useState<any[]>([]);

  // Settings State
  const [settingsEmail, setSettingsEmail] = useState('');
  const [settingsPassword, setSettingsPassword] = useState('');
  const [settingsFeedback, setSettingsFeedback] = useState('');

  // Check existing session
  useEffect(() => {
    const existing = getActiveAdminSession();
    if (existing) {
      setSession(existing);
      setSettingsEmail(existing.user.email);
    }
    setCatalog(getStoredProducts());

    // Load orders
    try {
      const storedOrders = localStorage.getItem('alora_orders_v1');
      if (storedOrders) setOrders(JSON.parse(storedOrders));
    } catch {}

    setLoading(false);
  }, []);

  // Step 1: Submit ID and Password
  const handleCredentialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const res = await initiateAdminLogin(adminId, password);
    if (!res.success) {
      setAuthError(res.error || 'Authentication failed');
      return;
    }

    setLoginStep('otp');
    setAuthSuccess(`Verification code dispatched to ${res.email}`);
    if (res.devOtp) {
      setDevOtpNotification(res.devOtp);
    }
  };

  // Step 2: Submit 6-digit OTP
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    const res = await verifyAdminOtp(otpInput);
    if (!res.success || !res.session) {
      setAuthError(res.error || 'Invalid OTP code');
      return;
    }

    setSession(res.session);
    setSettingsEmail(res.session.user.email);
    setDevOtpNotification(null);
    setCatalog(getStoredProducts());
  };

  const handleResendOtp = async () => {
    setAuthError('');
    const res = await resendAdminOtp();
    if (res.success && res.devOtp) {
      setDevOtpNotification(res.devOtp);
      setAuthSuccess('New OTP generated and sent to email.');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setSession(null);
    setLoginStep('credentials');
    setOtpInput('');
    setDevOtpNotification(null);
  };

  // Product Actions
  const handleOpenAddModal = () => {
    setEditingProduct({
      id: '',
      name: '',
      section: 'Clothing',
      category: 'Signature Pret',
      price: 9500,
      originalPrice: undefined,
      description: '',
      fabric: 'Pure Raw Silk with Hand-Worked Embellishments',
      image: '/alora/look-01.jpg',
      images: ['/alora/look-01.jpg'],
      sizes: ['S', 'M', 'L'],
      stock: 10,
      featured: false,
      newArrival: true,
      published: true,
    });
    setModalFeedback('');
    setShowImagePicker(false);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct({ ...p });
    setModalFeedback('');
    setShowImagePicker(false);
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name || !editingProduct.image) {
      setModalFeedback('Product name and image are required.');
      return;
    }

    const res = await saveStoredProduct(editingProduct as any);
    if (!res.success) {
      setModalFeedback(res.error || 'Failed to save product');
      return;
    }

    setCatalog(getStoredProducts());
    setIsModalOpen(false);
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Permanently remove "${name}" from the Alora Closet catalog?`)) {
      return;
    }
    await deleteStoredProduct(id);
    setCatalog(getStoredProducts());
  };

  const handleResetCatalog = () => {
    if (!confirm('Reset catalog to original Alora Closet collection? This will restore all default clothing and accessories.')) {
      return;
    }
    const restored = resetStoredProducts();
    setCatalog(restored);
  };

  // Settings Save
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsEmail.trim()) {
      setSettingsFeedback('Email cannot be empty.');
      return;
    }
    updateAdminCredentials(settingsEmail, settingsPassword);
    setSettingsFeedback('Admin credentials successfully updated! Use these credentials for next sign in.');
    setTimeout(() => setSettingsFeedback(''), 4000);
  };

  // Filtered catalog list
  const displayedCatalog = catalog.filter(p => {
    if (filterSection !== 'All' && p.section !== filterSection) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.section.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (loading) {
    return (
      <main className="admin-loading-screen">
        <div className="center">
          <ShieldCheck size={40} className="gold-icon" />
          <p>Initializing Secure Admin Studio...</p>
        </div>
      </main>
    );
  }

  // --- 1. SIGN IN SCREEN (ID + PASSWORD + EMAIL OTP) ---
  if (!session) {
    return (
      <main className="admin-auth-page">
        <div className="admin-auth-card">
          <div className="auth-brand-badge">
            <ShieldCheck size={28} className="gold-icon" />
            <span className="auth-brand-title">ALORA CLOSET · ADMIN STUDIO</span>
          </div>

          <h1 className="auth-heading">
            {loginStep === 'credentials' ? 'Administrator Login' : '2-Factor Security Verification'}
          </h1>
          <p className="auth-subtext">
            {loginStep === 'credentials' 
              ? 'Authorized personnel only. Please verify your administrator ID and master password.'
              : 'Enter the 6-digit one-time passcode (OTP) dispatched to your administrative email.'}
          </p>

          {/* Dev Mode Interactive OTP Notification Banner */}
          {devOtpNotification && (
            <div className="admin-dev-otp-banner">
              <div className="otp-banner-header">
                <Sparkles size={16} />
                <strong>SECURITY SIMULATION · EMAIL OTP DISPATCHED</strong>
              </div>
              <p className="otp-banner-body">
                Code sent to <u>{adminId}</u>: <strong className="otp-highlight">{devOtpNotification}</strong> (Valid for 10 min)
              </p>
              <button
                type="button"
                className="otp-autofill-btn"
                onClick={() => setOtpInput(devOtpNotification)}
              >
                Auto-fill OTP ({devOtpNotification})
              </button>
            </div>
          )}

          {authError && (
            <div className="auth-alert error">
              <AlertCircle size={16} />
              <span>{authError}</span>
            </div>
          )}

          {authSuccess && !devOtpNotification && (
            <div className="auth-alert success">
              <CheckCircle2 size={16} />
              <span>{authSuccess}</span>
            </div>
          )}

          {loginStep === 'credentials' ? (
            /* STEP 1: ID & Password */
            <form onSubmit={handleCredentialSubmit} className="admin-auth-form">
              <label className="auth-field">
                <span className="field-title">
                  <Mail size={15} /> Admin ID or Email Address
                </span>
                <input
                  type="text"
                  required
                  value={adminId}
                  onChange={e => setAdminId(e.target.value)}
                  placeholder="admin@aloracloset.com"
                  className="auth-input"
                />
              </label>

              <label className="auth-field">
                <span className="field-title">
                  <Lock size={15} /> Administrator Password
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="auth-input"
                />
              </label>

              <button type="submit" className="auth-submit-btn">
                <span>VERIFY CREDENTIALS & SEND OTP</span>
                <KeyRound size={16} />
              </button>

              <div className="auth-default-hint">
                <span>Default credentials pre-filled for local review:</span>
                <code>admin@aloracloset.com / alorapremium2026</code>
              </div>
            </form>
          ) : (
            /* STEP 2: 6-Digit Email OTP */
            <form onSubmit={handleOtpSubmit} className="admin-auth-form">
              <label className="auth-field">
                <span className="field-title">
                  <KeyRound size={15} /> 6-Digit Email Security OTP
                </span>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpInput}
                  onChange={e => setOtpInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 849201"
                  className="auth-input otp-large-input"
                  autoFocus
                />
              </label>

              <button type="submit" className="auth-submit-btn">
                <span>CONFIRM OTP & ACCESS STUDIO</span>
                <ShieldCheck size={16} />
              </button>

              <div className="otp-actions-row">
                <button 
                  type="button" 
                  className="otp-text-btn"
                  onClick={handleResendOtp}
                >
                  Resend Security Code
                </button>
                <span>•</span>
                <button 
                  type="button" 
                  className="otp-text-btn"
                  onClick={() => {
                    setLoginStep('credentials');
                    setDevOtpNotification(null);
                  }}
                >
                  Change ID / Password
                </button>
              </div>
            </form>
          )}

          <div className="auth-card-footer">
            <Link href="/" className="auth-back-link">
              ← Return to Alora Closet Storefront
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // --- 2. AUTHENTICATED ADMIN STUDIO ---
  return (
    <main className="admin-studio-page">
      {/* Top Admin Header Bar */}
      <header className="admin-top-bar">
        <div className="admin-top-left">
          <div className="admin-logo-group">
            <ShieldCheck size={24} className="gold-icon" />
            <div>
              <span className="admin-studio-title">ALORA CLOSET · ADMIN STUDIO</span>
              <span className="admin-badge-sub">MASTER CATALOG & STORE MANAGEMENT</span>
            </div>
          </div>
        </div>

        <div className="admin-top-right">
          <div className="admin-user-pill">
            <span className="user-dot" />
            <span className="user-email">{session.user.email}</span>
            <span className="user-role-badge">{session.user.role}</span>
          </div>

          <Link href="/shop" target="_blank" className="admin-header-btn" title="View live storefront">
            <span>View Store</span>
            <ExternalLink size={14} />
          </Link>

          <button 
            type="button" 
            onClick={handleLogout} 
            className="admin-header-btn logout" 
            title="Log out from Admin Studio"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Studio Navigation Tabs */}
      <nav className="studio-tabs-bar">
        <button
          type="button"
          className={`studio-tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          <Layers size={17} />
          <span>Product Studio ({catalog.length})</span>
        </button>

        <button
          type="button"
          className={`studio-tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <ShoppingBag size={17} />
          <span>Customer Orders ({orders.length})</span>
        </button>

        <button
          type="button"
          className={`studio-tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <KeyRound size={17} />
          <span>Security & Store Settings</span>
        </button>
      </nav>

      {/* TAB 1: PRODUCT STUDIO */}
      {activeTab === 'products' && (
        <section className="studio-section">
          <div className="studio-toolbar">
            <div className="toolbar-left">
              {/* Section Filters */}
              <div className="studio-pill-filters">
                <button
                  type="button"
                  className={`pill-btn ${filterSection === 'All' ? 'active' : ''}`}
                  onClick={() => setFilterSection('All')}
                >
                  All Sections ({catalog.length})
                </button>
                <button
                  type="button"
                  className={`pill-btn ${filterSection === 'Clothing' ? 'active' : ''}`}
                  onClick={() => setFilterSection('Clothing')}
                >
                  Clothing ({catalog.filter(p => p.section === 'Clothing').length})
                </button>
                <button
                  type="button"
                  className={`pill-btn ${filterSection === 'Accessories' ? 'active' : ''}`}
                  onClick={() => setFilterSection('Accessories')}
                >
                  Accessories ({catalog.filter(p => p.section === 'Accessories').length})
                </button>
              </div>

              {/* Search Box */}
              <div className="studio-search-wrap">
                <Search size={15} />
                <input
                  type="text"
                  placeholder="Filter by title, category, section..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="studio-search-input"
                />
              </div>
            </div>

            <div className="toolbar-right">
              <button 
                type="button" 
                className="btn dark add-product-btn"
                onClick={handleOpenAddModal}
              >
                <Plus size={16} />
                <span>ADD NEW ITEM</span>
              </button>
            </div>
          </div>

          {/* Product Items Table / Grid */}
          <div className="admin-table-container">
            <table className="admin-catalog-table">
              <thead>
                <tr>
                  <th>Visual</th>
                  <th>Item Details & Category</th>
                  <th>Section</th>
                  <th>Price (BDT ৳)</th>
                  <th>Inventory</th>
                  <th>Badges</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedCatalog.map(p => (
                  <tr key={p.id}>
                    <td className="table-img-cell">
                      <img src={p.image} alt={p.name} className="table-thumb" />
                    </td>
                    <td>
                      <div className="table-product-name">{p.name}</div>
                      <span className="table-product-cat">{p.category}</span>
                      {p.fabric && <div className="table-product-fabric">{p.fabric}</div>}
                    </td>
                    <td>
                      <span className={`section-badge-pill ${p.section.toLowerCase()}`}>
                        {p.section}
                      </span>
                    </td>
                    <td>
                      <div className="table-price">{money(p.price)}</div>
                      {p.originalPrice && (
                        <del className="table-original-price">{money(p.originalPrice)}</del>
                      )}
                    </td>
                    <td>
                      <span className={`stock-count-pill ${p.stock > 0 ? 'in' : 'out'}`}>
                        {p.stock > 0 ? `${p.stock} units` : 'Out of Stock'}
                      </span>
                    </td>
                    <td>
                      <div className="table-badges-col">
                        {p.featured && <span className="mini-badge gold">Featured</span>}
                        {p.newArrival && <span className="mini-badge green">New</span>}
                        {p.published === false && <span className="mini-badge grey">Draft</span>}
                      </div>
                    </td>
                    <td>
                      <div className="table-actions-row">
                        <button
                          type="button"
                          className="table-action-btn edit"
                          onClick={() => handleOpenEditModal(p)}
                          title="Edit this item"
                        >
                          <Edit3 size={15} />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          className="table-action-btn delete"
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          title="Delete this item"
                        >
                          <Trash2 size={15} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 2: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <section className="studio-section">
          <div className="orders-header">
            <h3>Customer Orders Received ({orders.length})</h3>
            <p>Orders placed via Cash on Delivery and bKash / Nagad mobile banking.</p>
          </div>

          {orders.length === 0 ? (
            <div className="orders-empty-state">
              <ShoppingBag size={48} strokeWidth={1.2} />
              <h4>No orders recorded yet</h4>
              <p>When customers complete checkout, their order summaries and shipping details will appear here.</p>
            </div>
          ) : (
            <div className="orders-grid">
              {orders.map((ord, idx) => (
                <div key={idx} className="admin-order-card">
                  <div className="order-card-top">
                    <div>
                      <span className="order-card-ref">{ord.orderId}</span>
                      <span className="order-card-date">{new Date(ord.createdAt).toLocaleString('en-GB')}</span>
                    </div>
                    <span className="order-status-badge pending">{ord.status}</span>
                  </div>

                  <div className="order-customer-box">
                    <strong>{ord.customer.fullName}</strong> · {ord.customer.phone}
                    <div className="order-address-line">
                      {ord.customer.streetAddress}, {ord.customer.district}, {ord.customer.division}
                    </div>
                  </div>

                  <div className="order-items-summary">
                    {ord.items.map((it: any, i: number) => (
                      <div key={i} className="order-item-line">
                        <span>{it.name} ({it.size}) x {it.quantity}</span>
                        <span>{money(it.price * it.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="order-card-bottom">
                    <div className="order-payment-method">
                      Method: <strong>{ord.paymentMethod.toUpperCase()}</strong>
                      {ord.bkashTrxId && ` (Trx: ${ord.bkashTrxId})`}
                    </div>
                    <div className="order-card-total">
                      Total: <strong>{money(ord.totalAmount)}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: SETTINGS */}
      {activeTab === 'settings' && (
        <section className="studio-section">
          <div className="settings-cards-grid">
            {/* Admin Credentials Update */}
            <div className="settings-box">
              <div className="settings-box-header">
                <KeyRound size={20} className="gold-icon" />
                <h4>Administrator Access Credentials</h4>
              </div>
              <p className="settings-box-desc">
                Update the master administrator ID/email and password used for login and OTP generation.
              </p>

              {settingsFeedback && (
                <div className="settings-feedback-alert">
                  <CheckCircle2 size={16} />
                  <span>{settingsFeedback}</span>
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="settings-form">
                <label className="form-field-wrap">
                  <span className="field-label">Admin Email / ID</span>
                  <input
                    type="email"
                    required
                    value={settingsEmail}
                    onChange={e => setSettingsEmail(e.target.value)}
                    className="field-input"
                  />
                </label>

                <label className="form-field-wrap">
                  <span className="field-label">New Password (leave blank to keep current)</span>
                  <input
                    type="password"
                    placeholder="Enter at least 6 characters"
                    value={settingsPassword}
                    onChange={e => setSettingsPassword(e.target.value)}
                    className="field-input"
                  />
                </label>

                <button type="submit" className="btn dark">
                  SAVE NEW CREDENTIALS
                </button>
              </form>
            </div>

            {/* Catalog Maintenance */}
            <div className="settings-box">
              <div className="settings-box-header">
                <RotateCcw size={20} className="gold-icon" />
                <h4>Catalog Reset & Data Maintenance</h4>
              </div>
              <p className="settings-box-desc">
                Restore the default curated catalog containing all original Alora Closet clothing ensembles and accessories.
              </p>
              <button 
                type="button" 
                className="btn reset-catalog-btn"
                onClick={handleResetCatalog}
              >
                RESTORE DEFAULT ALORA CATALOG
              </button>
            </div>
          </div>
        </section>
      )}

      {/* --- ADD / EDIT PRODUCT MODAL --- */}
      {isModalOpen && editingProduct && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div 
            className="product-modal-dialog"
            onClick={e => e.stopPropagation()}
            aria-label="Add or Edit Product"
          >
            <div className="modal-header">
              <div className="modal-title-wrap">
                <Sparkles size={18} className="gold-icon" />
                <h3>{editingProduct.id ? 'Edit Product Details' : 'Add New Item to Catalog'}</h3>
              </div>
              <button 
                type="button" 
                className="modal-close-btn"
                onClick={() => setIsModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {modalFeedback && (
              <div className="modal-feedback-alert">
                <AlertCircle size={16} />
                <span>{modalFeedback}</span>
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="modal-form">
              <div className="modal-columns">
                {/* Left Column: Details */}
                <div className="modal-left-col">
                  <label className="form-field-wrap">
                    <span className="field-label">Item Title / Garment Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Zahra Silk Organza Ensemble"
                      value={editingProduct.name || ''}
                      onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      className="field-input"
                    />
                  </label>

                  <div className="form-row-2">
                    {/* Section Selector */}
                    <label className="form-field-wrap">
                      <span className="field-label">Store Section *</span>
                      <select
                        value={editingProduct.section || 'Clothing'}
                        onChange={e => {
                          const sec = e.target.value as Section;
                          setEditingProduct({
                            ...editingProduct,
                            section: sec,
                            category: CATEGORIES_BY_SECTION[sec][0],
                          });
                        }}
                        className="field-input"
                      >
                        {SECTIONS.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </label>

                    {/* Category Selector */}
                    <label className="form-field-wrap">
                      <span className="field-label">Category *</span>
                      <select
                        value={editingProduct.category || ''}
                        onChange={e => setEditingProduct({ ...editingProduct, category: e.target.value })}
                        className="field-input"
                      >
                        {(editingProduct.section === 'Accessories' 
                          ? CATEGORIES_BY_SECTION.Accessories 
                          : CATEGORIES_BY_SECTION.Clothing
                        ).map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="form-row-2">
                    <label className="form-field-wrap">
                      <span className="field-label">Price (BDT ৳) *</span>
                      <input
                        type="number"
                        required
                        min={0}
                        value={editingProduct.price ?? ''}
                        onChange={e => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                        className="field-input"
                      />
                    </label>

                    <label className="form-field-wrap">
                      <span className="field-label">Original Price (optional strike-through)</span>
                      <input
                        type="number"
                        min={0}
                        value={editingProduct.originalPrice ?? ''}
                        onChange={e => setEditingProduct({ ...editingProduct, originalPrice: Number(e.target.value) || undefined })}
                        className="field-input"
                      />
                    </label>
                  </div>

                  <div className="form-row-2">
                    <label className="form-field-wrap">
                      <span className="field-label">Inventory Stock Units *</span>
                      <input
                        type="number"
                        required
                        min={0}
                        value={editingProduct.stock ?? 10}
                        onChange={e => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                        className="field-input"
                      />
                    </label>

                    <label className="form-field-wrap">
                      <span className="field-label">Available Sizes (comma separated)</span>
                      <input
                        type="text"
                        placeholder="XS, S, M, L, XL"
                        value={editingProduct.sizes ? editingProduct.sizes.join(', ') : 'S, M, L'}
                        onChange={e => setEditingProduct({
                          ...editingProduct,
                          sizes: e.target.value.split(',').map(s => s.trim()).filter(Boolean),
                        })}
                        className="field-input"
                      />
                    </label>
                  </div>

                  <label className="form-field-wrap">
                    <span className="field-label">Fabric & Craftsmanship Specifications</span>
                    <input
                      type="text"
                      placeholder="e.g. 100% Pure Raw Silk with Antique Tilla Embroidery"
                      value={editingProduct.fabric || ''}
                      onChange={e => setEditingProduct({ ...editingProduct, fabric: e.target.value })}
                      className="field-input"
                    />
                  </label>

                  <label className="form-field-wrap">
                    <span className="field-label">Product Editorial Story / Description</span>
                    <textarea
                      rows={3}
                      placeholder="Detailed description of the silhouette, craftsmanship, and occasion..."
                      value={editingProduct.description || ''}
                      onChange={e => setEditingProduct({ ...editingProduct, description: e.target.value })}
                      className="field-input"
                    />
                  </label>

                  {/* Checkbox Flags */}
                  <div className="checkboxes-row">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={Boolean(editingProduct.featured)}
                        onChange={e => setEditingProduct({ ...editingProduct, featured: e.target.checked })}
                      />
                      <span>Featured in Signature Edit</span>
                    </label>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={Boolean(editingProduct.newArrival)}
                        onChange={e => setEditingProduct({ ...editingProduct, newArrival: e.target.checked })}
                      />
                      <span>Mark as New Arrival</span>
                    </label>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={editingProduct.published !== false}
                        onChange={e => setEditingProduct({ ...editingProduct, published: e.target.checked })}
                      />
                      <span>Published (Visible in store)</span>
                    </label>
                  </div>
                </div>

                {/* Right Column: Visual Photo Picker */}
                <div className="modal-right-col">
                  <div className="image-preview-card">
                    <span className="field-label">Selected Main Photograph:</span>
                    <div className="preview-frame">
                      <img 
                        src={editingProduct.image || '/alora/look-01.jpg'} 
                        alt="Product preview" 
                      />
                    </div>
                    <div className="image-url-input-wrap">
                      <input
                        type="text"
                        placeholder="/alora/look-01.jpg"
                        value={editingProduct.image || ''}
                        onChange={e => setEditingProduct({ ...editingProduct, image: e.target.value })}
                        className="field-input"
                      />
                    </div>
                  </div>

                  {/* Brand Image Gallery Picker */}
                  <div className="brand-photo-picker-box">
                    <button
                      type="button"
                      className="btn photo-picker-toggle-btn"
                      onClick={() => setShowImagePicker(!showImagePicker)}
                    >
                      {showImagePicker ? 'Close Photo Library' : 'Choose from 65 Brand Photographs'}
                    </button>

                    {showImagePicker && (
                      <div className="thumbnails-picker-grid">
                        {ALL_LOOK_IMAGES.map((img, idx) => (
                          <div
                            key={idx}
                            className={`thumbnail-picker-item ${editingProduct.image === img ? 'selected' : ''}`}
                            onClick={() => setEditingProduct({ ...editingProduct, image: img })}
                            title={`Select Look ${idx + 1}`}
                          >
                            <img src={img} alt={`Look ${idx + 1}`} loading="lazy" />
                            <span className="thumb-label">Look {idx + 1}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="modal-footer-actions">
                <button 
                  type="button" 
                  className="btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  CANCEL
                </button>
                <button 
                  type="submit" 
                  className="btn dark save-modal-btn"
                >
                  <span>SAVE ITEM TO CATALOG</span>
                  <CheckCircle2 size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
