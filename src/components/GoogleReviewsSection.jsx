import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle, ThumbsUp, X, Sparkles } from 'lucide-react';

export default function GoogleReviewsSection({ reviews, onAddReview }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [branch, setBranch] = useState('Madipakkam');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author || !comment) return;
    const newRev = {
      id: Date.now(),
      author,
      rating,
      time: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      comment,
      branch
    };
    onAddReview(newRev);
    setIsModalOpen(false);
    setAuthor('');
    setComment('');
  };

  return (
    <section id="reviews-section" style={{ padding: '60px 0', background: 'rgba(0,0,0,0.2)' }}>
      <div className="container">
        
        {/* Section Header with Overall Rating Badge */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', gap: '20px' }}>
          <div>
            <span className="badge badge-rating" style={{ marginBottom: '12px' }}>
              <Star size={12} fill="var(--gold-star)" /> Verified Google Maps Reviews
            </span>
            <h2 style={{ fontSize: '2.4rem' }}>
              What Our <span className="gradient-text">Foodies Say</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '540px' }}>
              Over 500+ customer reviews across Madipakkam, Velachery, Ramapuram & Alwarthirunagar outlets.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Aggregate Score Card */}
            <div className="glass-panel" style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--gold-star)', lineHeight: 1 }}>4.4</div>
              <div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={16} fill="var(--gold-star)" color="var(--gold-star)" />
                  ))}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>500+ Google Reviews</div>
              </div>
            </div>

            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              <MessageSquarePlus size={18} /> Leave A Review
            </button>
          </div>
        </div>

        {/* Reviews Cards Carousel / Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {reviews.map((rev) => (
            <div key={rev.id} className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
              {/* Review Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img 
                    src={rev.avatar} 
                    alt={rev.author} 
                    style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border-glow)' }}
                  />
                  <div>
                    <h4 style={{ fontSize: '0.95rem', color: '#FFF' }}>{rev.author}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.time} • {rev.branch}</span>
                  </div>
                </div>

                <span className="badge badge-veg" style={{ fontSize: '0.7rem', padding: '2px 6px' }}>
                  <CheckCircle size={10} /> Google Verified
                </span>
              </div>

              {/* Star Rating */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                {[1, 2, 3, 4, 5].map(star => (
                  <Star 
                    key={star} 
                    size={14} 
                    fill={star <= rev.rating ? "var(--gold-star)" : "none"} 
                    color={star <= rev.rating ? "var(--gold-star)" : "var(--text-muted)"} 
                  />
                ))}
              </div>

              {/* Review Text */}
              <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontStyle: 'italic', flexGrow: 1, lineHeight: 1.5 }}>
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Leave Review Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.2rem' }}>Write a Google Review</h3>
              <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Enter your name"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', color: '#FFF', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Visited Outlet</label>
                <select 
                  value={branch} 
                  onChange={(e) => setBranch(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', color: '#FFF', fontSize: '0.9rem', outline: 'none' }}
                >
                  <option value="Madipakkam">Madipakkam Outlet</option>
                  <option value="Velachery">Velachery Outlet</option>
                  <option value="Ramapuram">Ramapuram Outlet</option>
                  <option value="Alwarthirunagar">Alwarthirunagar Outlet</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Star Rating</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[1, 2, 3, 4, 5].map(num => (
                    <button 
                      key={num} 
                      type="button" 
                      onClick={() => setRating(num)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      <Star 
                        size={28} 
                        fill={num <= rating ? "var(--gold-star)" : "none"} 
                        color={num <= rating ? "var(--gold-star)" : "var(--text-muted)"} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Your Feedback / Experience</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="Share how you enjoyed our softy ice cream, falooda, or pizza..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', color: '#FFF', fontSize: '0.9rem', outline: 'none', resize: 'none' }}
                />
              </div>

              <button type="submit" className="btn btn-accent" style={{ padding: '12px' }}>
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
