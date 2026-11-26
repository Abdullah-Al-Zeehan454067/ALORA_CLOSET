'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, ShieldCheck, Heart, Truck, RotateCcw, Sparkles, Check, Share2 } from 'lucide-react';
import { getStoredProducts } from '@/lib/products-store';
import { Product, money } from '@/lib/data';
import { useCart } from '@/lib/cart';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [quantity, setQuantity] = useState<number>(1);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [addedNotice, setAddedNotice] = useState(false);
  const [activeTab, setActiveTab] = useState<'fabric' | 'shipping' | 'care'>('fabric');

  useEffect(() => {
    const catalog = getStoredProducts();
    const found = catalog.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setSelectedImage(found.image);
      setSelectedSize(found.sizes && found.sizes.length > 0 ? found.sizes[0] : 'Standard');
      
      // Related products in same category or section
      const related = catalog
        .filter(p => p.id !== found.id && (p.category === found.category || p.section === found.section))
        .slice(0, 4);
      setRelatedProducts(related);
    }
  }, [id]);

  if (!product) {
    return (
      <main className="product-not-found-section">
        <div className="center">
          <h2>Piece Not Found</h2>
          <p>The garment or accessory you requested could not be located in our archives.</p>
          <Link href="/shop" className="btn dark">
            RETURN TO COLLECTION
          </Link>
        </div>
      </main>
    );
  }

  const allGalleryImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image];

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    router.push('/checkout');
  };

  const handleFacebookInquiry = () => {
    const text = `Hello Alora Closet! I would like to inquire regarding availability and bespoke sizing for "${product.name}" (${product.section} - ${product.category}), Size: ${selectedSize}, Price: ${money(product.price)}.`;
    window.open(`https://www.facebook.com/aloracloset.bd`, '_blank', 'noopener,noreferrer');
    alert(`Please message the Alora Closet Facebook page with your inquiry:\n\n"${text}"`);
  };

  return (
    <main className="product-detail-page">
      {/* Breadcrumb Navigation */}
      <nav className="detail-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href={`/shop?section=${product.section}`}>{product.section}</Link>
        <span>/</span>
        <Link href={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
        <span>/</span>
        <span className="current-crumb">{product.name}</span>
      </nav>

      {/* Main Product Showcase */}
      <div className="product-showcase-grid">
        {/* Left: Image Gallery */}
        <div className="gallery-column">
          <div className="gallery-main-viewport">
            <img 
              src={selectedImage || product.image} 
              alt={product.name} 
              className="gallery-hero-image"
            />
            {product.newArrival && (
              <span className="product-badge new">NEW ARRIVAL</span>
            )}
          </div>

          {allGalleryImages.length > 1 && (
            <div className="gallery-thumbnails-strip">
              {allGalleryImages.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  className={`thumbnail-btn ${selectedImage === img ? 'active' : ''}`}
                  onClick={() => setSelectedImage(img)}
                >
                  <img src={img} alt={`${product.name} perspective ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Actions */}
        <div className="details-column">
          <div className="detail-category-badge">
            <span>{product.section.toUpperCase()}</span>
            <span>·</span>
            <span>{product.category.toUpperCase()}</span>
          </div>

          <h1 className="detail-product-title">{product.name}</h1>

          <div className="detail-pricing-box">
            <span className="detail-current-price">{money(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="detail-original-price">{money(product.originalPrice)}</span>
            )}
            <span className="detail-vat-note">Inclusive of all local duties & taxes</span>
          </div>

          <p className="detail-description">{product.description}</p>

          {product.fabric && (
            <div className="detail-fabric-highlight">
              <Sparkles size={16} className="gold-icon" />
              <div>
                <strong>Fabric & Craft:</strong> {product.fabric}
              </div>
            </div>
          )}

          {/* Size Selector */}
          <div className="detail-option-group">
            <div className="option-label-row">
              <span className="option-label">SELECT SIZE:</span>
              <span className="size-guide-hint">Bespoke Fitting Available</span>
            </div>
            <div className="size-selector-boxes">
              {product.sizes.map(size => (
                <button
                  key={size}
                  type="button"
                  className={`size-box-btn ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Inventory */}
          <div className="detail-option-group">
            <span className="option-label">QUANTITY:</span>
            <div className="qty-and-stock-row">
              <div className="detail-qty-stepper">
                <button 
                  type="button" 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="qty-number">{quantity}</span>
                <button 
                  type="button" 
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>

              <div className="inventory-status">
                {product.stock > 0 ? (
                  <span className="stock-in">
                    <span className="stock-dot in" /> In Stock ({product.stock} available)
                  </span>
                ) : (
                  <span className="stock-out">
                    <span className="stock-dot out" /> Made to Order / Pre-order
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Purchase Actions */}
          <div className="detail-actions-stack">
            <button 
              type="button" 
              className="btn dark action-btn-full"
              onClick={handleAddToCart}
            >
              <ShoppingBag size={18} />
              <span>{addedNotice ? 'ADDED TO YOUR BAG ✓' : 'ADD TO SHOPPING BAG'}</span>
            </button>

            <button 
              type="button" 
              className="btn action-btn-full buy-now-btn"
              onClick={handleBuyNow}
            >
              <span>PROCEED TO BUY NOW</span>
            </button>

            <button 
              type="button" 
              className="facebook-concierge-btn"
              onClick={handleFacebookInquiry}
            >
              <span>Order or Inquire via Official Facebook</span>
            </button>
          </div>

          {/* Tabbed Info */}
          <div className="detail-tabs-section">
            <div className="detail-tabs-nav">
              <button 
                type="button" 
                className={`tab-btn ${activeTab === 'fabric' ? 'active' : ''}`}
                onClick={() => setActiveTab('fabric')}
              >
                Fabric Details
              </button>
              <button 
                type="button" 
                className={`tab-btn ${activeTab === 'shipping' ? 'active' : ''}`}
                onClick={() => setActiveTab('shipping')}
              >
                Delivery & Shipping
              </button>
              <button 
                type="button" 
                className={`tab-btn ${activeTab === 'care' ? 'active' : ''}`}
                onClick={() => setActiveTab('care')}
              >
                Care Instructions
              </button>
            </div>

            <div className="detail-tab-body">
              {activeTab === 'fabric' && (
                <div className="tab-pane">
                  <p><strong>Primary Textile:</strong> {product.fabric || 'Pure Silk / Cotton Silk Blend'}</p>
                  <p><strong>Embellishment:</strong> Antique tilla, dabka, resham silk threadwork, and artisanal sequins.</p>
                  <p><strong>Finishing:</strong> Hand-rolled hems and organza laser-cut scallop borders.</p>
                </div>
              )}
              {activeTab === 'shipping' && (
                <div className="tab-pane">
                  <p><strong>Inside Dhaka:</strong> Delivery within 24 to 48 hours (৳80 delivery charge).</p>
                  <p><strong>Outside Dhaka & Nationwide:</strong> 3 to 5 business days via courier (৳150 delivery charge).</p>
                  <p><strong>Complimentary Delivery:</strong> Automatically applied on all orders above ৳10,000.</p>
                </div>
              )}
              {activeTab === 'care' && (
                <div className="tab-pane">
                  <p>• Strictly dry clean only to preserve raw silk luster and metallic thread integrity.</p>
                  <p>• Iron on low reverse heat using a protective cotton press cloth.</p>
                  <p>• Store in breathable muslin garment bags away from direct moisture.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Collection */}
      {relatedProducts.length > 0 && (
        <section className="related-section">
          <div className="center">
            <span className="eyebrow">COMPLETE THE LOOK</span>
            <h2 className="heading">Complementary Ensembles</h2>
          </div>

          <div className="products-grid">
            {relatedProducts.map(rel => (
              <div key={rel.id} className="product-card">
                <Link href={`/product/${rel.id}`} className="product-card-link">
                  <div className="product-image-container">
                    <img src={rel.image} alt={rel.name} loading="lazy" />
                  </div>
                  <div className="product-meta">
                    <span className="product-category">{rel.section} · {rel.category}</span>
                    <h3 className="product-title">{rel.name}</h3>
                    <div className="product-price-row">
                      <span className="current-price">{money(rel.price)}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
