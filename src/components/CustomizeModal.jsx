import React, { useState, useMemo } from 'react';
import { X, Check, Plus, Minus, Sparkles } from 'lucide-react';

export default function CustomizeModal({ item, onClose, onAddToCart }) {
  if (!item) return null;

  const [selectedCone, setSelectedCone] = useState(
    item.options?.cones ? item.options.cones[0] : null
  );
  const [selectedSize, setSelectedSize] = useState(
    item.options?.sizes ? item.options.sizes[0] : null
  );
  const [selectedSpiciness, setSelectedSpiciness] = useState(
    item.options?.spiciness ? item.options.spiciness[0] : null
  );
  const [selectedCrust, setSelectedCrust] = useState(
    item.options?.crust ? item.options.crust[0] : null
  );
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Extra price calculations
  const extraPrice = useMemo(() => {
    let extra = 0;
    // Cone extra
    if (selectedCone && selectedCone.includes('+₹')) {
      const match = selectedCone.match(/\+₹(\d+)/);
      if (match) extra += parseInt(match[1], 10);
    }
    // Size extra
    if (selectedSize && selectedSize.includes('+₹')) {
      const match = selectedSize.match(/\+₹(\d+)/);
      if (match) extra += parseInt(match[1], 10);
    }
    // Crust extra
    if (selectedCrust && selectedCrust.includes('+₹')) {
      const match = selectedCrust.match(/\+₹(\d+)/);
      if (match) extra += parseInt(match[1], 10);
    }
    // Toppings extra
    selectedToppings.forEach(t => {
      extra += t.price;
    });
    return extra;
  }, [selectedCone, selectedSize, selectedCrust, selectedToppings]);

  const unitPrice = item.price + extraPrice;
  const totalPrice = unitPrice * quantity;

  const toggleTopping = (topping) => {
    if (selectedToppings.some(t => t.name === topping.name)) {
      setSelectedToppings(selectedToppings.filter(t => t.name !== topping.name));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const handleAdd = () => {
    onAddToCart({
      item,
      quantity,
      selectedCone,
      selectedSize,
      selectedSpiciness,
      selectedCrust,
      selectedToppings,
      unitPrice,
      totalPrice,
      specialInstructions
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.4rem' }}>🍦</span>
            <div>
              <h3 style={{ fontSize: '1.2rem' }}>{item.name}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Base Price: ₹{item.price}</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
          
          {/* Cones / Vessel Choice */}
          {item.options?.cones && (
            <div>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '10px', color: 'var(--primary-cyan)' }}>
                1. Choose Cone / Serving Cup:
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {item.options.cones.map((cone, idx) => (
                  <label key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    background: selectedCone === cone ? 'rgba(0, 210, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                    border: selectedCone === cone ? '1px solid var(--primary-cyan)' : '1px solid var(--border-light)',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input 
                        type="radio" 
                        name="cone" 
                        checked={selectedCone === cone} 
                        onChange={() => setSelectedCone(cone)}
                        style={{ accentColor: 'var(--primary-cyan)' }}
                      />
                      <span>{cone}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Pizza Crust Choice */}
          {item.options?.crust && (
            <div>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '10px', color: 'var(--primary-cyan)' }}>
                Select Crust Style:
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {item.options.crust.map((crust, idx) => (
                  <label key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    background: selectedCrust === crust ? 'rgba(0, 210, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                    border: selectedCrust === crust ? '1px solid var(--primary-cyan)' : '1px solid var(--border-light)',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input 
                        type="radio" 
                        name="crust" 
                        checked={selectedCrust === crust} 
                        onChange={() => setSelectedCrust(crust)}
                        style={{ accentColor: 'var(--primary-cyan)' }}
                      />
                      <span>{crust}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Spiciness Choice */}
          {item.options?.spiciness && (
            <div>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '10px', color: 'var(--accent-orange)' }}>
                Select Spice Level:
              </h4>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {item.options.spiciness.map((spice, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedSpiciness(spice)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 'var(--radius-full)',
                      border: selectedSpiciness === spice ? '1px solid var(--accent-orange)' : '1px solid var(--border-light)',
                      background: selectedSpiciness === spice ? 'rgba(255, 75, 43, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                      color: selectedSpiciness === spice ? '#FF4B2B' : 'var(--text-muted)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    🔥 {spice}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add-ons & Toppings */}
          {item.options?.toppings && (
            <div>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '10px', color: 'var(--primary-cyan)' }}>
                Extra Toppings & Dips:
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {item.options.toppings.map((topping, idx) => {
                  const isChecked = selectedToppings.some(t => t.name === topping.name);
                  return (
                    <label key={idx} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'space-between',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-sm)',
                      background: isChecked ? 'rgba(0, 210, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                      border: isChecked ? '1px solid var(--primary-cyan)' : '1px solid var(--border-light)',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input 
                          type="checkbox" 
                          checked={isChecked} 
                          onChange={() => toggleTopping(topping)}
                          style={{ accentColor: 'var(--primary-cyan)' }}
                        />
                        <span>{topping.name}</span>
                      </div>
                      <span style={{ color: 'var(--primary-cyan)', fontWeight: 600 }}>+₹{topping.price}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: 'var(--radius-md)' }}>
            <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>Select Quantity:</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button 
                type="button" 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--border-light)', background: 'transparent', color: '#FFF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Minus size={14} />
              </button>
              <span style={{ fontWeight: 800, fontSize: '1.1rem', minWidth: '20px', textAlign: 'center' }}>{quantity}</span>
              <button 
                type="button" 
                onClick={() => setQuantity(quantity + 1)}
                style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--primary-cyan)', background: 'rgba(0, 210, 255, 0.1)', color: 'var(--primary-cyan)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Total & Add Button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Amount</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-cyan)' }}>₹{totalPrice}</div>
          </div>
          <button className="btn btn-accent" onClick={handleAdd}>
            Add Custom Item To Cart
          </button>
        </div>
      </div>
    </div>
  );
}
