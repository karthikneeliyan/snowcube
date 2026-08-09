import React, { useState, useMemo } from 'react';
import { CATEGORIES, MENU_ITEMS } from '../data/snowcubeData';
import { Search, SlidersHorizontal, Plus, Star, Sparkles, Filter, IceCream, GlassWater, Flame, UtensilsCrossed, Pizza, CupSoda } from 'lucide-react';

const ICON_MAP = {
  Sparkles: Sparkles,
  IceCream: IceCream,
  GlassWater: GlassWater,
  Burger: Flame,
  Pizza: Pizza,
  UtensilsCrossed: UtensilsCrossed,
  CupSoda: CupSoda
};

export default function MenuSection({ onCustomizeItem, onQuickAdd }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      // Category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Veg filter
      if (vegOnly && !item.isVeg) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchTag = item.tag ? item.tag.toLowerCase().includes(q) : false;
        if (!matchName && !matchDesc && !matchTag) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviews - a.reviews; // Popular
    });
  }, [activeCategory, searchQuery, vegOnly, sortBy]);

  return (
    <section id="menu-section" style={{ padding: '60px 0' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge" style={{ background: 'rgba(0, 210, 255, 0.1)', color: 'var(--primary-cyan)', marginBottom: '12px' }}>
            Freshly Handcrafted Daily
          </span>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '12px' }}>
            Explore Our <span className="gradient-text">Snow Cube Menu</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '560px', margin: '0 auto' }}>
            Pick from our world-class softy ice cream cones, rich faloodas, molten cheese burgers, and sizzling quick bites.
          </p>
        </div>

        {/* Controls Bar: Search + Veg Toggle + Sort */}
        <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '32px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Search Box */}
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text"
              placeholder="Search softies, falooda, burgers, pizzas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px 10px 42px',
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-full)',
                color: '#FFF',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Filters & Toggles */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {/* Veg Only Toggle */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              <input 
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
                style={{ accentColor: '#22C55E', width: '16px', height: '16px', cursor: 'pointer' }}
              />
              <span className="badge badge-veg" style={{ padding: '2px 8px' }}>🌱 100% Veg Only</span>
            </label>

            {/* Sort Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <SlidersHorizontal size={16} color="var(--text-muted)" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid var(--border-light)',
                  color: '#FFF',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Top Rated (★)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Tabs Bar */}
        <div style={{
          display: 'flex',
          gap: '12px',
          overflowX: 'auto',
          paddingBottom: '16px',
          marginBottom: '32px',
          scrollbarWidth: 'none'
        }}>
          {CATEGORIES.map(cat => {
            const IconComp = ICON_MAP[cat.icon] || Sparkles;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-full)',
                  border: isActive ? '1px solid var(--primary-cyan)' : '1px solid var(--border-light)',
                  background: isActive ? 'linear-gradient(135deg, rgba(0, 210, 255, 0.2), rgba(58, 123, 213, 0.2))' : 'rgba(255, 255, 255, 0.03)',
                  color: isActive ? 'var(--primary-cyan)' : 'var(--text-muted)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'var(--transition)'
                }}
              >
                <IconComp size={16} />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Grid Items */}
        {filteredItems.length === 0 ? (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '12px' }}>No food or softy items found matching your filters.</p>
            <button className="btn btn-outline" onClick={() => { setActiveCategory('all'); setSearchQuery(''); setVegOnly(false); }}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {filteredItems.map(item => (
              <div key={item.id} className="glass-panel" style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'var(--transition)'
              }}>
                {/* Image & Badge Header */}
                <div style={{ position: 'relative', height: '190px', overflow: 'hidden' }}>
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />

                  {/* Top Badges */}
                  <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px' }}>
                    {item.tag && <span className="badge badge-bestseller">{item.tag}</span>}
                    <span className={item.isVeg ? "badge badge-veg" : "badge badge-nonveg"}>
                      {item.isVeg ? 'VEG' : 'NON-VEG'}
                    </span>
                  </div>

                  {/* Rating Tag */}
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    background: 'rgba(0,0,0,0.75)',
                    backdropFilter: 'blur(6px)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--gold-star)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <Star size={12} fill="var(--gold-star)" color="var(--gold-star)" /> {item.rating} ({item.reviews})
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: '#FFF' }}>{item.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px', flexGrow: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {item.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid var(--border-light)' }}>
                    <div>
                      <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-cyan)' }}>
                        ₹{item.price}
                      </span>
                      {item.originalPrice && (
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: '6px' }}>
                          ₹{item.originalPrice}
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      {item.options ? (
                        <button 
                          className="btn btn-outline" 
                          onClick={() => onCustomizeItem(item)}
                          style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                        >
                          Customize & Add
                        </button>
                      ) : (
                        <button 
                          className="btn btn-primary" 
                          onClick={() => onQuickAdd(item)}
                          style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                        >
                          <Plus size={16} /> Add
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
