'use client';

import { Product, sampleProducts } from './data';
import { supabase } from './supabase';

const STORAGE_KEY = 'alora_closet_catalog_v2';
const UPDATE_EVENT = 'alora_catalog_updated';

// Retrieve products with fallback to sampleProducts
export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') {
    return sampleProducts;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to read catalog from localStorage', err);
  }

  // First time initialization: seed sample products into localStorage
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProducts));
  } catch (e) {
    console.warn('Could not write initial seed to localStorage', e);
  }

  return sampleProducts;
}

// Save or Update a product
export async function saveStoredProduct(product: Partial<Product> & { name: string; category: string; price: number; image: string }): Promise<{ success: boolean; product?: Product; error?: string }> {
  try {
    const currentList = getStoredProducts();
    const isEdit = Boolean(product.id);
    let updatedProduct: Product;

    if (isEdit) {
      const index = currentList.findIndex(p => p.id === product.id);
      if (index === -1) {
        return { success: false, error: 'Product not found for update' };
      }
      updatedProduct = {
        ...currentList[index],
        ...product,
        section: product.section || currentList[index].section || 'Clothing',
        price: Number(product.price) || 0,
        stock: Number(product.stock) || 0,
        sizes: product.sizes && product.sizes.length > 0 ? product.sizes : currentList[index].sizes || ['S', 'M', 'L'],
      } as Product;
      currentList[index] = updatedProduct;
    } else {
      // Add new product
      const newId = 'alr-' + Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 6);
      updatedProduct = {
        id: newId,
        name: product.name,
        section: product.section || 'Clothing',
        category: product.category,
        price: Number(product.price) || 0,
        originalPrice: product.originalPrice ? Number(product.originalPrice) : undefined,
        description: product.description || '',
        fabric: product.fabric || 'Premium Handcrafted Fabric',
        image: product.image,
        images: product.images && product.images.length > 0 ? product.images : [product.image],
        sizes: product.sizes && product.sizes.length > 0 ? product.sizes : ['S', 'M', 'L'],
        stock: Number(product.stock) || 10,
        featured: Boolean(product.featured),
        newArrival: Boolean(product.newArrival),
        published: product.published !== undefined ? Boolean(product.published) : true,
      };
      currentList.unshift(updatedProduct);
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentList));
      window.dispatchEvent(new CustomEvent(UPDATE_EVENT, { detail: currentList }));
    }

    // Attempt Supabase sync in background if configured
    const s = supabase();
    if (s) {
      try {
        const payload = {
          name: updatedProduct.name,
          category: updatedProduct.category,
          price: updatedProduct.price,
          description: updatedProduct.description,
          image: updatedProduct.image,
          stock: updatedProduct.stock,
          featured: updatedProduct.featured,
          published: updatedProduct.published,
        };
        if (isEdit) {
          await s.from('products').update(payload).eq('id', updatedProduct.id);
        } else {
          await s.from('products').insert({ ...payload, id: updatedProduct.id });
        }
      } catch (sbErr) {
        console.warn('Supabase sync skipped/failed:', sbErr);
      }
    }

    return { success: true, product: updatedProduct };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to save product' };
  }
}

// Delete a product
export async function deleteStoredProduct(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const currentList = getStoredProducts();
    const updated = currentList.filter(p => p.id !== id);

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent(UPDATE_EVENT, { detail: updated }));
    }

    const s = supabase();
    if (s) {
      try {
        await s.from('products').delete().eq('id', id);
      } catch (sbErr) {
        console.warn('Supabase delete failed:', sbErr);
      }
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to delete product' };
  }
}

// Reset catalog back to original samples
export function resetStoredProducts(): Product[] {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProducts));
    window.dispatchEvent(new CustomEvent(UPDATE_EVENT, { detail: sampleProducts }));
  }
  return sampleProducts;
}

// Event listener hook helper
export function onCatalogUpdate(callback: (products: Product[]) => void) {
  if (typeof window === 'undefined') return () => {};

  const handler = (e: Event) => {
    const custom = e as CustomEvent;
    if (custom.detail) {
      callback(custom.detail);
    } else {
      callback(getStoredProducts());
    }
  };

  window.addEventListener(UPDATE_EVENT, handler);
  window.addEventListener('storage', handler);

  return () => {
    window.removeEventListener(UPDATE_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}
