import React from 'react';
import { BRIGHTCALL_PRODUCTS } from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, CheckIcon } from './Icons';

function ProductVisual({ productId }) {
  if (productId === 'ai-voice-agents') {
    return (
      <div className="mini-ui" aria-hidden="true">
        <div className="mini-ui__head">
          <span>AI Voice Agent Flow</span>
          <span className="mini-ui__badge">Inbound &amp; Outbound</span>
        </div>
        <div className="mini-ui__rows">
          <div className="mini-ui__row mini-ui__row--active">
            <span>Incoming inquiry answered</span>
            <span className="mini-ui__tag">ACTIVE</span>
          </div>
          <div className="mini-ui__row">
            <span>Lead qualification questions</span>
            <span className="mini-ui__tag">VERIFIED</span>
          </div>
          <div className="mini-ui__row">
            <span>Consultation slot requested</span>
            <span className="mini-ui__tag">BOOKED</span>
          </div>
        </div>
      </div>
    );
  }

  if (productId === 'speed-to-lead') {
    return (
      <div className="mini-ui" aria-hidden="true">
        <div className="mini-ui__head">
          <span>Speed To Lead Trigger</span>
          <span className="mini-ui__badge">Auto-Call</span>
        </div>
        <div className="mini-ui__rows">
          <div className="mini-ui__row">
            <span>Website form submitted</span>
            <span className="mini-ui__tag">EVENT</span>
          </div>
          <div className="mini-ui__row mini-ui__row--active">
            <span>Automated call triggered</span>
            <span className="mini-ui__tag">DIALING</span>
          </div>
          <div className="mini-ui__row">
            <span>Connected to available advisor</span>
            <span className="mini-ui__tag">ROUTED</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mini-ui" aria-hidden="true">
      <div className="mini-ui__head">
        <span>Smart Dialer Queue</span>
        <span className="mini-ui__badge">Outbound</span>
      </div>
      <div className="mini-ui__rows">
        <div className="mini-ui__row mini-ui__row--active">
          <span>Priority Callback List</span>
          <span className="mini-ui__tag">IN QUEUE</span>
        </div>
        <div className="mini-ui__row">
          <span>Follow-Up Campaign Sequence</span>
          <span className="mini-ui__tag">ORGANIZED</span>
        </div>
        <div className="mini-ui__row">
          <span>Call Disposition &amp; Notes</span>
          <span className="mini-ui__tag">TRACKED</span>
        </div>
      </div>
    </div>
  );
}

export default function ProductsSection({ onSelectProduct }) {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="products"
      ref={ref}
      className="section section--white"
      aria-labelledby="products-heading"
    >
      <div className="container">
        <div className={`section-header section-header--center reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Brightcall.ai Platform
          </div>
          <h2 id="products-heading" className="section-title">
            Core Voice Automation Products
          </h2>
          <p className="section-subtitle">
            Three purpose-built communication capabilities designed to help your team
            respond faster, automate repetitive calls, and manage outbound activity with
            precision.
          </p>
        </div>

        <div className="products-grid">
          {BRIGHTCALL_PRODUCTS.map((product, index) => (
            <article
              key={product.id}
              className={`product-card reveal-left reveal-delay-${index + 1} ${isVisible ? 'is-visible' : ''}`}
            >
              <div className="product-card__visual">
                <ProductVisual productId={product.id} />
              </div>

              <div className="product-card__body">
                <span className="product-card__kicker">{product.kicker}</span>
                <h3 className="product-card__title">{product.name}</h3>
                <p className="product-card__desc">{product.summary}</p>

                <ul className="product-card__list">
                  {product.capabilities.map((cap) => (
                    <li key={cap}>
                      <CheckIcon size={15} />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="product-card__action"
                  onClick={() => onSelectProduct(product)}
                >
                  Learn More
                  <ArrowRightIcon size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
