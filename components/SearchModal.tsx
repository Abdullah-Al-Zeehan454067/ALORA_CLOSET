'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { getStoredProducts } from '@/lib/products-store';
import { Product, money } from '@/lib/data';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (isOpen) {
      setAllProducts(getStoredProducts());
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase().trim();
    const filtered = allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.section.toLowerCase().includes(q) ||
      (p.fabric && p.fabric.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q))
    );
    setResults(filtered);
  }, [query, allProducts]);

  if (!isOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div 
        className="search-modal-container"
        onClick={e => e.stopPropagation()}
        aria-label="Search Catalog"
      >
        {/* Search Input Bar */}
        <div className="search-modal-header">
          <Search size={22} className="search-input-icon" />
          <input
            type="text"
            className="search-input-field"
            placeholder="Search our luxury collection, shawls, pret, clutches..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button 
              type="button" 
              className="search-clear-btn"
              onClick={() => setQuery('')}
            >
              <X size={18} />
            </button>
          )}
          <button 
            type="button" 
            className="search-close-btn"
            onClick={onClose}
          >
            ESC
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        {!query && (
          <div className="search-suggestions-box">
            <span className="suggestions-title">POPULAR SEARCHES:</span>
            <div className="suggestion-tags">
              {['Signature Pret', 'Festive Edit', 'Shawls', 'Raw Silk', 'Clutches', 'Embroidered', 'Jewellery'].map(tag => (
                <button
                  key={tag}
                  type="button"
                  className="suggestion-tag"
                  onClick={() => setQuery(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        <div className="search-results-area">
          {query && results.length === 0 && (
            <div className="search-no-results">
              <p>No pieces found matching &ldquo;{query}&rdquo;</p>
              <span className="no-results-hint">
                Try searching for general terms like &quot;Pret&quot;, &quot;Silk&quot;, &quot;Shawl&quot;, or &quot;Festive&quot;.
              </span>
            </div>
          )}

          {results.length > 0 && (
            <div className="search-results-grid">
              {results.slice(0, 8).map(p => (
                <Link
                  key={p.id}
                  href={`/product/${p.id}`}
                  className="search-result-card"
                  onClick={onClose}
                >
                  <div className="search-card-img-box">
                    <img src={p.image} alt={p.name} />
                  </div>
                  <div className="search-card-content">
                    <span className="search-card-section">{p.section} · {p.category}</span>
                    <h4 className="search-card-name">{p.name}</h4>
                    <div className="search-card-price">{money(p.price)}</div>
                  </div>
                  <ArrowRight size={16} className="search-card-arrow" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
