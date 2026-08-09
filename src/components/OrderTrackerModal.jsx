import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Clock, MapPin, Phone, Sparkles, ChefHat, Bike, PackageCheck, AlertCircle } from 'lucide-react';

const TRACKING_STEPS = [
  { id: 1, title: 'Order Confirmed', subtitle: 'Kitchen accepted your order', icon: CheckCircle2 },
  { id: 2, title: 'Preparing Food & Softies', subtitle: 'Swirling softies & baking crusts', icon: ChefHat },
  { id: 3, title: 'Quality & Chill Check', subtitle: 'Packing in insulated cold-pack box', icon: Sparkles },
  { id: 4, title: 'Out For Delivery', subtitle: 'Rider Vignesh is on his way', icon: Bike },
  { id: 5, title: 'Order Delivered', subtitle: 'Enjoy your Snow Cube meal!', icon: PackageCheck }
];

export default function OrderTrackerModal({ order, onClose }) {
  if (!order) return null;

  const [currentStepIndex, setCurrentStepIndex] = useState(1);
  const [minutesRemaining, setMinutesRemaining] = useState(24);

  // Auto-progress simulated steps every 12 seconds for demonstration
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev < TRACKING_STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
      setMinutesRemaining(prev => Math.max(0, prev - 5));
    }, 12000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '540px' }}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="pulse-live"></span>
              <h3 style={{ fontSize: '1.2rem' }}>Live Order Tracker</h3>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Order ID: <span style={{ color: 'var(--primary-cyan)', fontWeight: 700 }}>#{order.id}</span></p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* ETA Banner */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.15), rgba(58, 123, 213, 0.15))',
          border: '1px solid var(--border-glow)',
          borderRadius: 'var(--radius-md)',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between',
          marginBottom: '24px'
        }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>ESTIMATED TIME</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFF' }}>
              {minutesRemaining > 0 ? `${minutesRemaining} Minutes` : 'Arriving Now!'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>DELIVERY MODE</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary-cyan)', textTransform: 'capitalize' }}>
              {order.deliveryType === 'delivery' ? '🚴 Home Delivery' : '🛍️ Store Pickup'}
            </div>
          </div>
        </div>

        {/* Vertical Step Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '28px', paddingLeft: '8px' }}>
          {TRACKING_STEPS.map((step, idx) => {
            const IconComp = step.icon;
            const isCompleted = idx <= currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <div key={step.id} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
                {/* Connecting vertical line */}
                {idx < TRACKING_STEPS.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    left: '17px',
                    top: '36px',
                    bottom: '-20px',
                    width: '2px',
                    background: idx < currentStepIndex ? 'var(--primary-cyan)' : 'var(--border-light)'
                  }} />
                )}

                {/* Step Circle Icon */}
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: isCompleted ? 'var(--primary-cyan)' : 'rgba(255,255,255,0.05)',
                  border: isCompleted ? 'none' : '1px solid var(--border-light)',
                  color: isCompleted ? '#000' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  zIndex: 2,
                  boxShadow: isCurrent ? 'var(--shadow-neon)' : 'none',
                  transition: 'var(--transition)'
                }}>
                  <IconComp size={18} />
                </div>

                {/* Step Text Details */}
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', color: isCompleted ? '#FFF' : 'var(--text-muted)' }}>
                    {step.title}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {step.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rider / Store Contact Bar */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-md)',
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between',
          marginBottom: '20px'
        }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Delivery Agent: Vignesh K.</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Outlet: {order.outlet.name}</div>
          </div>
          <a 
            href={`tel:${order.outlet.phone}`}
            className="btn btn-outline"
            style={{ padding: '8px 14px', fontSize: '0.8rem' }}
          >
            <Phone size={14} /> Call Agent
          </a>
        </div>

        {/* Summary of Items */}
        <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {order.items.length} item(s) • Total Paid: <span style={{ color: 'var(--primary-cyan)', fontWeight: 700 }}>₹{order.totalAmount}</span>
          </div>
          <button className="btn btn-primary" onClick={onClose} style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
