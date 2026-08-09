import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Flame, Star, Tag } from 'lucide-react';

export default function Hero({ onExploreMenu, selectedOutlet }) {
  return (
    <section style={{ padding: '60px 0 40px', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}>
          {/* Left Column Text */}
          <div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
              <span className="badge" style={{ background: 'rgba(0, 210, 255, 0.15)', color: 'var(--primary-cyan)', border: '1px solid var(--border-glow)' }}>
                <Sparkles size={12} /> Premier Softy Destination
              </span>
              <span className="badge badge-rating">
                <Star size={12} fill="var(--gold-star)" color="var(--gold-star)" /> {selectedOutlet.rating}★ Google Rated ({selectedOutlet.reviewsCount}+ Reviews)
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', lineHeight: 1.15, marginBottom: '20px' }}>
              Chill Out With <br />
              <span className="gradient-text">Signature Softies</span> & Delicious Bites
            </h1>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '28px', maxWidth: '540px' }}>
              From swirl-dipped Madagascar vanilla softies to authentic faloodas, gourmet cheese-burst pizzas, and double-patty burgers. Handcrafted fresh in {selectedOutlet.name.split('(')[0]}.
            </p>

            {/* Offer Pill */}
            <div style={{
              background: 'rgba(255, 65, 108, 0.1)',
              border: '1px dashed var(--accent-pink)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 18px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '32px'
            }}>
              <Tag size={20} color="var(--accent-pink)" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#FFF' }}>Use Code: <span style={{ color: 'var(--accent-pink)' }}>SNOW20</span></div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Get 20% OFF on your first food & softy order above ₹200</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#menu-section" className="btn btn-accent" onClick={onExploreMenu}>
                Explore Menu Catalog <ArrowRight size={18} />
              </a>
              <a href="#outlets-section" className="btn btn-outline">
                Outlet Directions
              </a>
            </div>
          </div>

          {/* Right Column Showcase Visual */}
          <div style={{ position: 'relative' }}>
            <div className="glass-panel" style={{
              padding: '24px',
              borderRadius: 'var(--radius-lg)',
              position: 'relative',
              background: 'linear-gradient(145deg, rgba(19, 26, 43, 0.9), rgba(11, 15, 25, 0.95))',
              boxShadow: 'var(--shadow-neon)'
            }}>
              <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', height: '320px', marginBottom: '20px' }}>
                <img 
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" 
                  alt="Triple Chocolate Softy Dip"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span className="badge badge-bestseller" style={{ position: 'absolute', top: '16px', left: '16px' }}>
                  <Flame size={12} /> #1 Bestseller Today
                </span>
                <span style={{
                  position: 'absolute',
                  bottom: '16px',
                  right: '16px',
                  background: 'rgba(0,0,0,0.75)',
                  backdropFilter: 'blur(8px)',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'var(--primary-cyan)'
                }}>
                  ₹89 <span style={{ fontSize: '0.8rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>₹110</span>
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Triple Chocolate Softy Dip</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Madagascar vanilla, Belgian dark dip & cashews</p>
                </div>
                <div style={{
                  background: 'rgba(34, 197, 94, 0.15)',
                  color: '#4ADE80',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <ShieldCheck size={14} /> 100% Pure Milk
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
