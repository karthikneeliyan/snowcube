import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag, Sparkles, CheckCircle2 } from 'lucide-react';
import { PROMO_CODES } from '../data/snowcubeData';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  deliveryType,
  setDeliveryType,
  appliedCoupon,
  setAppliedCoupon
}) {
  if (!isOpen) return null;

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Subtotal calculation
  const subtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

  // Discount calculation
  let discountAmount = 0;
  if (appliedCoupon && PROMO_CODES[appliedCoupon]) {
    const codeInfo = PROMO_CODES[appliedCoupon];
    if (subtotal >= codeInfo.minAmount) {
      if (codeInfo.discountPercent) {
        discountAmount = Math.min((subtotal * codeInfo.discountPercent) / 100, codeInfo.maxDiscount);
      } else if (codeInfo.discountFlat) {
        discountAmount = codeInfo.discountFlat;
      }
    }
  }

  const deliveryFee = deliveryType === 'delivery' ? 30 : 0;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee + taxes);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    const code = couponInput.trim().toUpperCase();
    if (!PROMO_CODES[code]) {
      setCouponError('Invalid promo code. Try SNOW20 or ICE50');
      return;
    }
    const codeInfo = PROMO_CODES[code];
    if (subtotal < codeInfo.minAmount) {
      setCouponError(`Min order of ₹${codeInfo.minAmount} required for ${code}`);
      return;
    }
    setAppliedCoupon(code);
    setCouponSuccess(`Coupon ${code} applied successfully!`);
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ justifyContent: 'flex-end', padding: 0 }}>
      <div 
        className="glass-panel" 
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          height: '100vh',
          borderRadius: '0',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid var(--border-glow)',
          animation: 'slideInRight 0.3s ease-out',
          background: 'var(--bg-dark)'
        }}
      >
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag color="var(--primary-cyan)" />
            <h3 style={{ fontSize: '1.2rem' }}>Your Snow Cart ({cartItems.length})</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Delivery / Pickup Toggle */}
        <div style={{ padding: '16px 24px 0' }}>
          <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-full)', padding: '4px' }}>
            <button 
              onClick={() => setDeliveryType('delivery')}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: deliveryType === 'delivery' ? 'var(--primary-cyan)' : 'transparent',
                color: deliveryType === 'delivery' ? '#000' : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'var(--transition)'
              }}
            >
              🚴 Home Delivery (+₹30)
            </button>
            <button 
              onClick={() => setDeliveryType('pickup')}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: deliveryType === 'pickup' ? 'var(--primary-cyan)' : 'transparent',
                color: deliveryType === 'pickup' ? '#000' : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'var(--transition)'
              }}
            >
              🛍️ Store Pickup (Free)
            </button>
          </div>
        </div>

        {/* Scrollable Cart Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🍦</div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Your Cart is Empty</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>Add some softy ice creams or fast food items to get started!</p>
              <button className="btn btn-outline" onClick={onClose}>
                Browse Menu
              </button>
            </div>
          ) : (
            cartItems.map((cartItem, idx) => (
              <div key={idx} style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                padding: '14px',
                display: 'flex',
                gap: '12px'
              }}>
                <img 
                  src={cartItem.item.image} 
                  alt={cartItem.item.name}
                  style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <h4 style={{ fontSize: '0.95rem' }}>{cartItem.item.name}</h4>
                    <button 
                      onClick={() => onRemoveItem(idx)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                    >
                      <Trash2 size={14} color="#F87171" />
                    </button>
                  </div>

                  {/* Customization Details Pills */}
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    {cartItem.selectedCone && <div>• {cartItem.selectedCone}</div>}
                    {cartItem.selectedSpiciness && <div>• Spice: {cartItem.selectedSpiciness}</div>}
                    {cartItem.selectedCrust && <div>• Crust: {cartItem.selectedCrust}</div>}
                    {cartItem.selectedToppings?.length > 0 && (
                      <div>• Toppings: {cartItem.selectedToppings.map(t => t.name).join(', ')}</div>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontWeight: 800, color: 'var(--primary-cyan)', fontSize: '1rem' }}>
                      ₹{cartItem.totalPrice}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.3)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>
                      <button 
                        onClick={() => onUpdateQuantity(idx, cartItem.quantity - 1)}
                        style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{cartItem.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(idx, cartItem.quantity + 1)}
                        style={{ background: 'none', border: 'none', color: 'var(--primary-cyan)', cursor: 'pointer' }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Promo Coupon Form */}
        {cartItems.length > 0 && (
          <div style={{ padding: '0 24px 16px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
            <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Tag size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  placeholder="Promo Code (e.g. SNOW20)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px 8px 36px',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    color: '#FFF',
                    fontSize: '0.85rem',
                    textTransform: 'uppercase'
                  }}
                />
              </div>
              <button type="submit" className="btn btn-outline" style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
                Apply
              </button>
            </form>

            {couponError && <p style={{ fontSize: '0.75rem', color: '#F87171', marginTop: '6px' }}>{couponError}</p>}
            {couponSuccess && <p style={{ fontSize: '0.75rem', color: '#4ADE80', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> {couponSuccess}</p>}
          </div>
        )}

        {/* Bill Summary & Proceed */}
        {cartItems.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border-light)', background: 'rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span style={{ color: '#FFF' }}>₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4ADE80' }}>
                  <span>Discount ({appliedCoupon})</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              {deliveryType === 'delivery' && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Delivery Fee</span>
                  <span style={{ color: '#FFF' }}>₹{deliveryFee}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>GST & Taxes (5%)</span>
                <span style={{ color: '#FFF' }}>₹{taxes}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 800, color: '#FFF', paddingTop: '8px', borderTop: '1px dashed var(--border-light)' }}>
                <span>To Pay</span>
                <span style={{ color: 'var(--primary-cyan)' }}>₹{finalTotal}</span>
              </div>
            </div>

            <button className="btn btn-accent" style={{ width: '100%', padding: '14px' }} onClick={onProceedToCheckout}>
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
