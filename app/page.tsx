'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, ShoppingBag, ShieldCheck, Check, Heart } from 'lucide-react';
import { getStoredProducts, onCatalogUpdate } from '@/lib/products-store';
import { Product, money } from '@/lib/data';
import { useCart } from '@/lib/cart';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    setProducts(getStoredProducts());
    const unsub = onCatalogUpdate(updated => setProducts(updated));
    return () => unsub();
  }, []);

  const handleQuickAdd = (e: React.MouseEvent, p: Product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(p, p.sizes && p.sizes[0] ? p.sizes[0] : 'Standard', 1);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const featuredClothing = products.filter(p => p.section === 'Clothing' && p.featured).slice(0, 4);
  const newArrivals = products.filter(p => p.newArrival).slice(0, 4);
  const accessories = products.filter(p => p.section === 'Accessories').slice(0, 4);

  return (
    <main className="homepage">
      {/* 1. Full-Width Fashion Campaign Hero */}
      <section className="hero-banner">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-eyebrow">
            <Sparkles size={14} className="hero-sparkle" />
            <span>THE COUTURE EDIT · AUTUMN / FESTIVE 2026</span>
          </div>
          <h1 className="hero-headline">
            Elegance,<br />
            <em className="hero-italic">reimagined.</em>
          </h1>
          <p className="hero-subtext">
            Distinctive South Asian silhouettes. Intricate hand-worked tilla and zardozi craftsmanship. An ode to effortless royal grace.
          </p>
          <div className="hero-actions">
            <Link href="/shop" className="btn hero-btn-primary">
              EXPLORE THE COLLECTION
            </Link>
            <Link href="/shop?section=Accessories" className="btn hero-btn-secondary">
              DISCOVER ACCESSORIES
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Collection Pillar Cards (Clothing vs Accessories) */}
      <section className="pillars-section">
        <div className="pillars-grid">
          <Link href="/shop?section=Clothing" className="pillar-card">
            <div className="pillar-image-wrap">
              <img src="/alora/look-28.jpg" alt="Alora Clothing Ensembles" />
              <div className="pillar-image-overlay" />
            </div>
            <div className="pillar-copy">
              <span className="pillar-tag">HAUTE COUTURE & PRET</span>
              <h3 className="pillar-title">Luxury Clothing</h3>
              <p className="pillar-desc">Explore hand-embellished peshwas, raw silk kurtis, and festive edits.</p>
              <span className="pillar-action">
                <span>View Clothing</span>
                <ArrowRight size={15} />
              </span>
            </div>
          </Link>

          <Link href="/shop?section=Accessories" className="pillar-card">
            <div className="pillar-image-wrap">
              <img src="/alora/look-08.jpg" alt="Alora Handcrafted Accessories" />
              <div className="pillar-image-overlay" />
            </div>
            <div className="pillar-copy">
              <span className="pillar-tag">HEIRLOOM ACCESSORIES</span>
              <h3 className="pillar-title">Artisanal Accessories</h3>
              <p className="pillar-desc">Jamawar shawls, royal velvet minaudières, and heritage bridal jewellery.</p>
              <span className="pillar-action">
                <span>View Accessories</span>
                <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Featured The Alora Edit */}
      <section className="section featured-section">
        <div className="section-header center">
          <span className="eyebrow">CURATED WITH INTENTION</span>
          <h2 className="heading">The Signature Edit</h2>
          <p className="intro">A considered selection of masterfully crafted pieces for every momentous occasion.</p>
        </div>

        <div className="products-grid">
          {(featuredClothing.length > 0 ? featuredClothing : products.slice(0, 4)).map(p => (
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
                    title="Quick Add to Shopping Bag"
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

        <div className="center section-footer-btn">
          <Link href="/shop" className="btn dark">
            VIEW ALL PIECES
          </Link>
        </div>
      </section>

      {/* 4. Editorial Storytelling Section */}
      <section className="editorial-story-section">
        <div className="story-split">
          <div className="story-image-wrap">
            <img src="/alora/look-01.jpg" alt="Alora Closet Artisanal Heritage" />
            <div className="story-image-badge">
              <span>ESTABLISHED IN BANGLADESH</span>
            </div>
          </div>
          <div className="story-content">
            <span className="eyebrow">THE ALORA ATELIER</span>
            <h2 className="story-heading">
              A wardrobe of<br />
              <em className="story-italic">quiet confidence.</em>
            </h2>
            <p className="story-text">
              Born from a reverence for heritage South Asian needlecraft and modern poise, Alora Closet curates bespoke luxury that transcends ephemeral trends. Each design is individually tailored with pure silks, fine chiffons, and authentic artisanal embellishments.
            </p>
            <div className="story-highlights">
              <div className="highlight-item">
                <span className="highlight-num">100%</span>
                <span className="highlight-label">Authentic Raw Silk & Fabrics</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-num">Hand</span>
                <span className="highlight-label">Embroidered Tilla & Marori</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-num">Custom</span>
                <span className="highlight-label">Bespoke Fit Concierge</span>
              </div>
            </div>
            <Link href="/shop" className="btn dark">
              DISCOVER OUR WORLD
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Accessories Spotlight */}
      <section className="section accessories-section">
        <div className="section-header center">
          <span className="eyebrow">HEIRLOOM ACCESSORIES</span>
          <h2 className="heading">The Finishing Flourish</h2>
          <p className="intro">Kashmiri Jamawar shawls, hand-worked minaudières, and gilded bridal jewellery.</p>
        </div>

        <div className="products-grid">
          {(accessories.length > 0 ? accessories : products.filter(p => p.section === 'Accessories').slice(0, 4)).map(p => (
            <div key={p.id} className="product-card">
              <Link href={`/product/${p.id}`} className="product-card-link">
                <div className="product-image-container">
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <button 
                    type="button" 
                    className={`quick-add-btn ${addedId === p.id ? 'added' : ''}`}
                    onClick={(e) => handleQuickAdd(e, p)}
                    title="Quick Add to Bag"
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
                    {p.originalPrice && (
                      <span className="original-price">{money(p.originalPrice)}</span>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="center section-footer-btn">
          <Link href="/shop?section=Accessories" className="btn dark">
            EXPLORE ALL ACCESSORIES
          </Link>
        </div>
      </section>

      {/* 6. Campaign Visual Strip */}
      <section className="section center campaign-strip-section">
        <span className="eyebrow">FOLLOW THE JOURNEY</span>
        <h2 className="heading">Alora, in Focus</h2>
        <p className="intro">Moments of grandeur captured across our bespoke collections.</p>
        
        <div className="campaign-strip-grid">
          {[41, 45, 54, 62, 33, 28].map(i => (
            <div key={i} className="campaign-photo-box">
              <img 
                src={`/alora/look-${String(i).padStart(2, '0')}.jpg`} 
                alt={`Alora Campaign Look ${i}`} 
                loading="lazy" 
              />
            </div>
          ))}
        </div>

        <div className="campaign-social-box">
          <a 
            className="btn dark" 
            href="https://www.facebook.com/aloracloset.bd" 
            target="_blank" 
            rel="noreferrer"
          >
            CONNECT ON FACEBOOK · @aloracloset.bd
          </a>
        </div>
      </section>
    </main>
  );
}
