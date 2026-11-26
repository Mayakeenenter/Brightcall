import React from 'react';
import { BRIGHTCALL_PRODUCTS } from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon, CheckIcon } from './Icons';

function ProductVisual({ productId }) {
  if (productId === 'ai-voice-agents') {
    return (
      <div className="mini-ui" aria-hidden="true">
        <div className="mini-ui__head">
          <span className="mini-ui__state">
            <span className="signal-dot signal-dot--live" />
            AI → human handoff
          </span>
          <span className="illustrative-badge">Illustrative</span>
        </div>
        <div className="mini-ui__rows">
          <div className="mini-ui__row mini-ui__row--active">
            <span>Incoming inquiry answered</span>
            <span className="mini-ui__tag">Live</span>
          </div>
          <div className="mini-ui__row">
            <span>Intent &amp; need confirmed</span>
            <span className="mini-ui__tag">Briefed</span>
          </div>
          <div className="mini-ui__row">
            <span>Next step: consultation</span>
            <span className="mini-ui__tag">Booked</span>
          </div>
        </div>
      </div>
    );
  }

  if (productId === 'speed-to-lead') {
    return (
      <div className="mini-ui" aria-hidden="true">
        <div className="mini-ui__head">
          <span className="mini-ui__state">
            <span className="signal-dot signal-dot--live" />
            New inquiry
          </span>
          <span className="illustrative-badge">Illustrative</span>
        </div>
        <div className="mini-ui__rows">
          <div className="mini-ui__row">
            <span>Website form submitted</span>
            <span className="mini-ui__tag">Captured</span>
          </div>
          <div className="mini-ui__row mini-ui__row--active">
            <span>Speed to Lead call initiated</span>
            <span className="mini-ui__tag">Calling</span>
          </div>
          <div className="mini-ui__row">
            <span>Connected to available advisor</span>
            <span className="mini-ui__tag">Connected</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mini-ui" aria-hidden="true">
      <div className="mini-ui__head">
        <span className="mini-ui__state">
          <span className="signal-dot" />
          CRM updated
        </span>
        <span className="illustrative-badge">Illustrative</span>
      </div>
      <div className="mini-ui__rows">
        <div className="mini-ui__row mini-ui__row--active">
          <span>Priority callback queue</span>
          <span className="mini-ui__tag">Ready</span>
        </div>
        <div className="mini-ui__row">
          <span>Follow-up call sequence</span>
          <span className="mini-ui__tag">Organized</span>
        </div>
        <div className="mini-ui__row">
          <span>Outcome &amp; notes saved</span>
          <span className="mini-ui__tag">Synced</span>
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
            Brightcall platform
          </div>
          <h2 id="products-heading" className="section-title">
            Core voice automation{' '}
            <span className="section-title-accent">products.</span>
          </h2>
          <p className="section-subtitle">
            Three focused capabilities that help your team answer promptly, connect while
            intent is warm, and keep outbound calling organized.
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
                  Learn more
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
