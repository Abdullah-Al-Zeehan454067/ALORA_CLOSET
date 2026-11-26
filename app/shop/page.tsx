'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Filter, SlidersHorizontal, ShoppingBag, Check, X, RotateCcw } from 'lucide-react';
import { getStoredProducts, onCatalogUpdate } from '@/lib/products-store';
import { Product, money, SECTIONS, CATEGORIES_BY_SECTION } from '@/lib/data';
import { useCart } from '@/lib/cart';

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  // Filter States
  const [selectedSection, setSelectedSection] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setProducts(getStoredProducts());
    const unsub = onCatalogUpdate(updated => setProducts(updated));
    return () => unsub();
  }, []);

  // Sync with URL parameters
  useEffect(() => {
    const sec = searchParams.get('section');
    const cat = searchParams.get('category');
    const filter = searchParams.get('filter');

    if (sec && (sec === 'Clothing' || sec === 'Accessories')) {
      setSelectedSection(sec);
    } else {
      setSelectedSection('All');
    }

    if (cat) {
      setSelectedCategory(cat);
    } else {
      setSelectedCategory('All');
    }

    if (filter === 'new') {
      setSortBy('newest');
    } else if (filter === 'featured') {
      setSortBy('featured');
    }
  }, [searchParams]);

  const handleQuickAdd = (e: React.MouseEvent, p: Product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(p, p.sizes && p.sizes[0] ? p.sizes[0] : 'Standard', 1);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const resetFilters = () => {
    setSelectedSection('All');
    setSelectedCategory('All');
    setPriceRange('All');
    setSortBy('featured');
  };

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // Published check
      if (p.published === false) return false;

      // Section check
      if (selectedSection !== 'All' && p.section !== selectedSection) {
        return false;
      }

      // Category check
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }

      // Price range
      if (priceRange === 'under5k' && p.price >= 5000) return false;
      if (priceRange === '5k-10k' && (p.price < 5000 || p.price > 10000)) return false;
      if (priceRange === '10k-15k' && (p.price < 10000 || p.price > 15000)) return false;
      if (priceRange === 'above15k' && p.price <= 15000) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, selectedSection, selectedCategory, priceRange, sortBy]);

  return (
    <main className="shop-page">
      {/* Header Banner */}
      <div className="shop-hero-header">
        <span className="eyebrow">THE ARCHIVAL WARDROBE</span>
        <h1 className="heading">
          {selectedCategory !== 'All' 
            ? selectedCategory 
            : selectedSection !== 'All' 
              ? `${selectedSection} Collection` 
              : 'All Masterpieces'}
        </h1>
        <p className="intro">
          Discover hand-finished couture, signature pret silhouettes, and heirloom South Asian accessories.
        </p>
      </div>

      {/* Main Layout with Sidebar */}
      <div className="shop-container">
        {/* Mobile Filter Toggle */}
        <div className="mobile-filter-bar">
          <button 
            type="button" 
            className="mobile-filter-toggle"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
          >
            <SlidersHorizontal size={16} />
            <span>FILTERS & CATEGORIES</span>
            {(selectedSection !== 'All' || selectedCategory !== 'All' || priceRange !== 'All') && (
              <span className="active-filter-indicator" />
            )}
          </button>

          <div className="sort-dropdown-wrap">
            <select 
              value={sortBy} 
              onChange={e => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured First</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Sidebar Filter Panel */}
        <aside className={`shop-sidebar ${mobileFilterOpen ? 'mobile-open' : ''}`}>
          <div className="sidebar-filter-header">
            <span className="filter-panel-title">REFINE COLLECTION</span>
            <button 
              type="button" 
              className="mobile-close-filter-btn"
              onClick={() => setMobileFilterOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          {/* Section Filter (Clothing vs Accessories) */}
          <div className="filter-group">
            <h4 className="filter-group-title">MAIN SECTIONS</h4>
            <div className="filter-options">
              <button
                type="button"
                className={`filter-option-btn ${selectedSection === 'All' ? 'active' : ''}`}
                onClick={() => {
                  setSelectedSection('All');
                  setSelectedCategory('All');
                }}
              >
                <span>All Sections</span>
                <span className="filter-count">({products.length})</span>
              </button>
              {SECTIONS.map(sec => (
                <button
                  key={sec}
                  type="button"
                  className={`filter-option-btn ${selectedSection === sec ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedSection(sec);
                    setSelectedCategory('All');
                  }}
                >
                  <span>{sec}</span>
                  <span className="filter-count">
                    ({products.filter(p => p.section === sec).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Specific Categories */}
          <div className="filter-group">
            <h4 className="filter-group-title">CATEGORIES</h4>
            <div className="filter-options">
              <button
                type="button"
                className={`filter-option-btn ${selectedCategory === 'All' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('All')}
              >
                <span>All Categories</span>
              </button>
              
              {/* Show Clothing categories */}
              {(selectedSection === 'All' || selectedSection === 'Clothing') && (
                <div className="category-subgroup">
                  <div className="subgroup-label">Clothing</div>
                  {CATEGORIES_BY_SECTION.Clothing.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-option-btn indent ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedSection('Clothing');
                        setSelectedCategory(cat);
                      }}
                    >
                      <span>{cat}</span>
                      <span className="filter-count">
                        ({products.filter(p => p.category === cat).length})
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Show Accessories categories */}
              {(selectedSection === 'All' || selectedSection === 'Accessories') && (
                <div className="category-subgroup">
                  <div className="subgroup-label">Accessories</div>
                  {CATEGORIES_BY_SECTION.Accessories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-option-btn indent ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedSection('Accessories');
                        setSelectedCategory(cat);
                      }}
                    >
                      <span>{cat}</span>
                      <span className="filter-count">
                        ({products.filter(p => p.category === cat).length})
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="filter-group">
            <h4 className="filter-group-title">PRICE RANGE (BDT ৳)</h4>
            <div className="filter-options">
              {[
                { label: 'All Prices', val: 'All' },
                { label: 'Under ৳5,000', val: 'under5k' },
                { label: '৳5,000 - ৳10,000', val: '5k-10k' },
                { label: '৳10,000 - ৳15,000', val: '10k-15k' },
                { label: 'Above ৳15,000', val: 'above15k' },
              ].map(opt => (
                <button
                  key={opt.val}
                  type="button"
                  className={`filter-option-btn ${priceRange === opt.val ? 'active' : ''}`}
                  onClick={() => setPriceRange(opt.val)}
                >
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reset Filters */}
          <div className="filter-reset-wrap">
            <button 
              type="button" 
              className="filter-reset-btn"
              onClick={resetFilters}
            >
              <RotateCcw size={14} />
              <span>Reset All Filters</span>
            </button>
          </div>
        </aside>

        {/* Product Catalog Grid */}
        <section className="shop-main-content">
          <div className="catalog-toolbar">
            <span className="catalog-count-text">
              Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>

            <div className="desktop-sort-wrap">
              <label htmlFor="desktop-sort-select">SORT BY:</label>
              <select 
                id="desktop-sort-select"
                value={sortBy} 
                onChange={e => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="featured">Featured First</option>
                <option value="newest">New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="shop-empty-state">
              <h3>No pieces matched your selected filters</h3>
              <p>Try resetting filters or exploring other categories from our collection.</p>
              <button 
                type="button" 
                className="btn dark" 
                onClick={resetFilters}
              >
                CLEAR ALL FILTERS
              </button>
            </div>
          ) : (
            <div className="products-grid catalog-grid">
              {filteredProducts.map(p => (
                <div key={p.id} className="product-card">
                  <Link href={`/product/${p.id}`} className="product-card-link">
                    <div className="product-image-container">
                      <img src={p.image} alt={p.name} loading="lazy" />
                      {p.originalPrice && p.originalPrice > p.price && (
                        <span className="product-badge sale">FESTIVE EDIT</span>
                      )}
                      {p.newArrival && (
                        <span className="product-badge new">NEW</span>
                      )}
                      <button 
                        type="button" 
                        className={`quick-add-btn ${addedId === p.id ? 'added' : ''}`}
                        onClick={(e) => handleQuickAdd(e, p)}
                        title="Add to Shopping Bag"
                      >
                        {addedId === p.id ? (
                          <>
                            <Check size={14} />
                            <span>ADDED</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag size={14} />
                            <span>ADD TO BAG</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="product-meta">
                      <span className="product-category">{p.section} · {p.category}</span>
                      <h3 className="product-title">{p.name}</h3>
                      <div className="product-price-row">
                        <span className="current-price">{money(p.price)}</span>
                        {p.originalPrice && p.originalPrice > p.price && (
                          <span className="original-price">{money(p.originalPrice)}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="section center">Loading collection...</div>}>
      <ShopContent />
    </Suspense>
  );
}
