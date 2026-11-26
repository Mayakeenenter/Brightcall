import React from 'react';
import { ASSET_PATHS, KEEN_CONTACT_URL } from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import { ArrowRightIcon } from './Icons';

export default function FinalCtaSection({ onOpenConsultation }) {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="contact-cta"
      ref={ref}
      className="final-cta-section"
      aria-labelledby="final-cta-heading"
    >
      <div className="container">
        <div className={`final-cta-card reveal-right ${isVisible ? 'is-visible' : ''}`}>
          <div className="final-cta-card__pattern" aria-hidden="true" />

          <div className="final-cta-card__inner">
            <div className="final-cta-logos" aria-label="KEEN Enterprises and Brightcall.ai">
              <img
                src={ASSET_PATHS.keenLogo}
                alt="KEEN Enterprises"
                width="104"
                height="26"
                style={{ borderRadius: '4px' }}
              />
              <span className="final-cta-logos__sep" aria-hidden="true" />
              <img
                src={ASSET_PATHS.brightcallWhiteSvg}
                alt="Brightcall.ai"
                width="118"
                height="26"
              />
            </div>

            <h2 id="final-cta-heading" className="final-cta__title">
              Ready to Make Every Call Count?
            </h2>
            <p className="final-cta__desc">
              Discover how Brightcall.ai and KEEN Enterprises can help your business
              connect faster, automate communication, and create better customer
              experiences.
            </p>

            <div className="final-cta__actions">
              <a
                href={KEEN_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--white btn--lg"
              >
                Talk to Our Experts
                <ArrowRightIcon size={17} />
              </a>
              <button
                type="button"
                className="btn btn--outline-dark btn--lg"
                onClick={onOpenConsultation}
              >
                Request a Demo Here
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
