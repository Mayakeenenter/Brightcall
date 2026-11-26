import React, { useEffect } from 'react';
import { ArrowRightIcon, CheckIcon, CloseIcon } from './Icons';

export default function ProductModal({ product, onClose, onBookDemo }) {
  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <div className="product-card__kicker">{product.kicker}</div>
            <h3 id="product-modal-title" className="modal-title">
              {product.name}
            </h3>
            <p className="modal-subtitle">{product.detailOverview}</p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close product details"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <ul className="modal-list">
          {product.detailHighlights.map((point) => (
            <li key={point}>
              <span className="check-badge">
                <CheckIcon size={12} />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="modal-actions">
          <button type="button" className="btn btn--secondary btn--sm" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => {
              onClose();
              onBookDemo(product.name);
            }}
          >
            Request a {product.name} Demo
            <ArrowRightIcon size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
