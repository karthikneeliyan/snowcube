import React, { useState } from 'react';
import { X, QrCode, CreditCard, Banknote, ShieldCheck, Check, ArrowRight } from 'lucide-react';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  deliveryType,
  selectedOutlet,
  appliedCoupon,
  onOrderPlaced
}) {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi', 'card', 'cod'
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Bill calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  let discountAmount = 0;
  if (appliedCoupon === 'SNOW20') discountAmount = Math.min((subtotal * 0.2), 100);
  if (appliedCoupon === 'ICE50') discountAmount = 50;

  const deliveryFee = deliveryType === 'delivery' ? 30 : 0;
  const taxes = Math.round(subtotal * 0.05);
  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee + taxes);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!customerName || !customerPhone || (deliveryType === 'delivery' && !deliveryAddress)) {
      alert('Please fill out all contact & delivery fields.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const newOrder = {
        id: 'SC-' + Math.floor(100000 + Math.random() * 900000),
        customerName,
        customerPhone,
        deliveryAddress: deliveryType === 'delivery' ? deliveryAddress : 'Pickup from ' + selectedOutlet.name,
        deliveryType,
        paymentMethod,
        items: cartItems,
        totalAmount: finalTotal,
        outlet: selectedOutlet,
        placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'Order Placed'
      };
      onOrderPlaced(newOrder);
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.3rem' }}>Complete Your Snow Order</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Outlet: <span style={{ color: 'var(--primary-cyan)' }}>{selectedOutlet.name}</span>
            </p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Customer Contact Details */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-cyan)', marginBottom: '12px' }}>
              1. Customer Information
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Karthik Kumar"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#FFF',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Mobile Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+91 98765 43210"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#FFF',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            {deliveryType === 'delivery' && (
              <div style={{ marginTop: '12px' }}>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Delivery Address</label>
                <textarea 
                  required
                  rows={2}
                  placeholder="Flat No, Street Name, Landmark..."
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#FFF',
                    fontSize: '0.9rem',
                    outline: 'none',
                    resize: 'none'
                  }}
                />
              </div>
            )}
          </div>

          {/* Payment Method Selector */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-cyan)', marginBottom: '12px' }}>
              2. Select Payment Method
            </h4>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: paymentMethod === 'upi' ? '1px solid var(--primary-cyan)' : '1px solid var(--border-light)',
                  background: paymentMethod === 'upi' ? 'rgba(0, 210, 255, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                  color: paymentMethod === 'upi' ? 'var(--primary-cyan)' : 'var(--text-muted)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}
              >
                <QrCode size={20} />
                <span>UPI / QR</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: paymentMethod === 'card' ? '1px solid var(--primary-cyan)' : '1px solid var(--border-light)',
                  background: paymentMethod === 'card' ? 'rgba(0, 210, 255, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                  color: paymentMethod === 'card' ? 'var(--primary-cyan)' : 'var(--text-muted)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}
              >
                <CreditCard size={20} />
                <span>Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: paymentMethod === 'cod' ? '1px solid var(--primary-cyan)' : '1px solid var(--border-light)',
                  background: paymentMethod === 'cod' ? 'rgba(0, 210, 255, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                  color: paymentMethod === 'cod' ? 'var(--primary-cyan)' : 'var(--text-muted)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}
              >
                <Banknote size={20} />
                <span>Cash</span>
              </button>
            </div>

            {/* UPI QR Display Container */}
            {paymentMethod === 'upi' && (
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px border-light',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '160px',
                  height: '160px',
                  background: '#FFF',
                  padding: '10px',
                  borderRadius: '12px',
                  margin: '0 auto 12px',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center'
                }}>
                  {/* QR Image Simulation */}
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=snowcube@upi%26pn=SnowCube%26am=${finalTotal}`} 
                    alt="Snow Cube UPI QR"
                    style={{ width: '100%', height: '100%' }}
                  />
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--primary-cyan)', fontWeight: 600 }}>Scan with GPay, PhonePe, Paytm, or CRED</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>UPI ID: snowcube@upi</p>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                <input 
                  type="text" 
                  placeholder="Card Number (4532 XXXX XXXX 8901)" 
                  style={{ width: '100%', padding: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', color: '#FFF', marginBottom: '10px', fontSize: '0.85rem' }} 
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <input type="text" placeholder="MM/YY" style={{ padding: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', color: '#FFF', fontSize: '0.85rem' }} />
                  <input type="password" placeholder="CVV" maxLength={4} style={{ padding: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', color: '#FFF', fontSize: '0.85rem' }} />
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '14px', borderRadius: 'var(--radius-md)', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                💡 Pay ₹{finalTotal} with Cash or UPI upon {deliveryType === 'delivery' ? 'delivery at your doorstep' : 'pickup at restaurant outlet'}.
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Payable</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-cyan)' }}>₹{finalTotal}</div>
            </div>

            <button 
              type="submit" 
              className="btn btn-accent"
              disabled={isSubmitting}
              style={{ padding: '14px 28px' }}
            >
              {isSubmitting ? 'Confirming Order...' : 'Pay & Place Order'} <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
