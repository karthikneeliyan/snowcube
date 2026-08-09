import React from 'react';
import { Heart, Instagram, Facebook, Twitter, Phone, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#070A12', borderTop: '1px solid var(--border-light)', padding: '60px 0 30px', color: 'var(--text-muted)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div className="logo-icon" style={{ width: '36px', height: '36px', fontSize: '1.2rem' }}>🍦</div>
              <div className="brand-name" style={{ fontSize: '1.2rem' }}>
                SNOW <span className="gradient-text">CUBE</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '20px' }}>
              Chennai's favorite destination for Madagascar softy ice creams, thick faloodas, molten cheese burgers, and crisp artisanal pizzas.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <Instagram size={18} />
              </a>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <Facebook size={18} />
              </a>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Outlets */}
          <div>
            <h4 style={{ color: '#FFF', fontSize: '1rem', marginBottom: '16px' }}>Our Chennai Outlets</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
              <li>📍 Madipakkam Main Outlet</li>
              <li>📍 Velachery 100ft Road</li>
              <li>📍 Ramapuram SRM Gate</li>
              <li>📍 Alwarthirunagar Arcot Road</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#FFF', fontSize: '1rem', marginBottom: '16px' }}>Popular Categories</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
              <li><a href="#menu-section" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Signature Softies Cone</a></li>
              <li><a href="#menu-section" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Royal Kesar Pista Falooda</a></li>
              <li><a href="#menu-section" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Double Cheese Supreme Burger</a></li>
              <li><a href="#menu-section" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Death By Chocolate Sundae</a></li>
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h4 style={{ color: '#FFF', fontSize: '1rem', marginBottom: '16px' }}>Operating Hours</h4>
            <p style={{ fontSize: '0.85rem', marginBottom: '8px' }}>Monday - Sunday</p>
            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary-cyan)', marginBottom: '16px' }}>10:30 AM - 11:30 PM</p>
            <div className="badge badge-veg">
              <span className="pulse-live"></span> Kitchen Open Now
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '24px', textAlign: 'center', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>© {new Date().getFullYear()} Snow Cube Restaurant Chain. All rights reserved.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Crafted with <Heart size={14} color="var(--accent-pink)" fill="var(--accent-pink)" /> for Snow Cube Food Lovers
          </div>
        </div>
      </div>
    </footer>
  );
}
