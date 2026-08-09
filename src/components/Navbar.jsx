import React from 'react';
import { ShoppingBag, MapPin, Sparkles, Star, Search, Clock, Compass } from 'lucide-react';

export default function Navbar({ 
  selectedOutlet, 
  onSelectOutlet, 
  cartCount, 
  onOpenCart, 
  onOpenOrderTracker, 
  hasActiveOrder,
  onOpenReviews
}) {
  return (
    <header className="navbar">
      <div className="container nav-container">
        {/* Brand Logo */}
        <a href="#" className="brand-logo">
          <div className="logo-icon">🍦</div>
          <div>
            <div className="brand-name">
              SNOW <span className="gradient-text">CUBE</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span className="pulse-live"></span> SOFTIES & FOOD
            </div>
          </div>
        </a>

        {/* Outlet Switcher Pill */}
        <button className="outlet-select-btn" onClick={onSelectOutlet}>
          <MapPin size={14} color="var(--primary-cyan)" />
          <span>{selectedOutlet.name.split('(')[0]}</span>
          <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>▼</span>
        </button>

        {/* Nav Navigation Links */}
        <nav>
          <ul className="nav-links">
            <li>
              <a href="#menu-section" className="nav-link active">
                <Sparkles size={16} /> Menu Catalog
              </a>
            </li>
            <li>
              <a href="#reviews-section" className="nav-link">
                <Star size={16} color="var(--gold-star)" /> Google Reviews (4.4★)
              </a>
            </li>
            <li>
              <a href="#outlets-section" className="nav-link">
                <Compass size={16} /> Locations & Map
              </a>
            </li>
          </ul>
        </nav>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {hasActiveOrder && (
            <button 
              className="btn btn-outline" 
              onClick={onOpenOrderTracker}
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <Clock size={16} className="pulse-live" /> Track Order
            </button>
          )}

          <button className="cart-btn" onClick={onOpenCart}>
            <ShoppingBag size={18} />
            <span>Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
