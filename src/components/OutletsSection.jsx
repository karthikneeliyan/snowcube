import React from 'react';
import { OUTLETS } from '../data/snowcubeData';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Star } from 'lucide-react';

export default function OutletsSection({ selectedOutlet, onSelectOutlet }) {
  return (
    <section id="outlets-section" style={{ padding: '60px 0' }}>
      <div className="container">
        
        {/* Section Title */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge" style={{ background: 'rgba(0, 210, 255, 0.1)', color: 'var(--primary-cyan)', marginBottom: '12px' }}>
            Find Your Nearest Outlet
          </span>
          <h2 style={{ fontSize: '2.4rem', marginBottom: '12px' }}>
            Snow Cube <span className="gradient-text">Branches & Maps</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '560px', margin: '0 auto' }}>
            Visit us for fresh soft-serve ice creams or place orders online for direct doorstep delivery.
          </p>
        </div>

        {/* Branch Tabs Bar */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '36px'
        }}>
          {OUTLETS.map(outlet => {
            const isSelected = selectedOutlet.id === outlet.id;
            return (
              <button
                key={outlet.id}
                onClick={() => onSelectOutlet(outlet)}
                style={{
                  padding: '12px 24px',
                  borderRadius: 'var(--radius-full)',
                  border: isSelected ? '1px solid var(--primary-cyan)' : '1px solid var(--border-light)',
                  background: isSelected ? 'linear-gradient(135deg, rgba(0, 210, 255, 0.2), rgba(58, 123, 213, 0.2))' : 'rgba(255, 255, 255, 0.03)',
                  color: isSelected ? 'var(--primary-cyan)' : 'var(--text-muted)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'var(--transition)'
                }}
              >
                <MapPin size={16} />
                {outlet.name.split('(')[0]}
                {outlet.isMain && <span className="badge badge-bestseller" style={{ fontSize: '0.65rem' }}>MAIN</span>}
              </button>
            );
          })}
        </div>

        {/* Selected Outlet Grid Display */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          alignItems: 'stretch'
        }}>
          {/* Details Card */}
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.4rem' }}>{selectedOutlet.name}</h3>
                <span className="badge badge-rating">
                  <Star size={12} fill="var(--gold-star)" /> {selectedOutlet.rating}★
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.95rem', color: 'var(--text-main)', marginBottom: '28px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <MapPin size={20} color="var(--primary-cyan)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div>{selectedOutlet.address}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Landmark: {selectedOutlet.landmark}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Clock size={20} color="var(--primary-cyan)" style={{ flexShrink: 0 }} />
                  <div>
                    <div>Store Hours: <span style={{ color: '#4ADE80', fontWeight: 600 }}>{selectedOutlet.hours}</span></div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Open 7 Days a Week</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Phone size={20} color="var(--primary-cyan)" style={{ flexShrink: 0 }} />
                  <div>
                    <div>Contact: <a href={`tel:${selectedOutlet.phone}`} style={{ color: 'var(--primary-cyan)', textDecoration: 'none', fontWeight: 600 }}>{selectedOutlet.phone}</a></div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <a 
                href={selectedOutlet.directionsUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                <Navigation size={16} /> Get Google Map Directions
              </a>
            </div>
          </div>

          {/* Interactive Google Map Embed Frame */}
          <div className="glass-panel" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', minHeight: '320px', position: 'relative' }}>
            <iframe
              title={`Google Map for ${selectedOutlet.name}`}
              src={selectedOutlet.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
