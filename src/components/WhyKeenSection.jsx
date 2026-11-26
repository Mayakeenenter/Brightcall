import React from 'react';
import { WHY_KEEN_PILLARS } from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import {
  CodeIcon,
  DatabaseIcon,
  GlobeIcon,
  HeadphonesIcon,
  ShieldCheckIcon,
} from './Icons';

const PILLAR_ICONS = {
  'crm-expertise': DatabaseIcon,
  'custom-integration': CodeIcon,
  'business-focused': ShieldCheckIcon,
  'technical-support': HeadphonesIcon,
  'regional-presence': GlobeIcon,
};

export default function WhyKeenSection() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="why-keen"
      ref={ref}
      className="section section--white"
      aria-labelledby="why-keen-heading"
    >
      <div className="container">
        <div className={`section-header section-header--center reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Why KEEN Enterprises
          </div>
          <h2 id="why-keen-heading" className="section-title">
            Your technology &amp;{' '}
            <span className="section-title-accent">implementation partner.</span>
          </h2>
          <p className="section-subtitle">
            Selecting the right voice platform is only step one. KEEN Enterprises ensures
            Brightcall is configured, connected, and supported around how your team works.
          </p>
        </div>

        <div className="why-grid">
          {WHY_KEEN_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.id] || ShieldCheckIcon;
            const directionClass =
              index < 3
                ? 'reveal-left'
                : index === 3
                  ? 'reveal-left'
                  : 'reveal-right';
            const delayClass = `reveal-delay-${(index % 3) + 1}`;
            return (
              <article
                key={pillar.id}
                className={`why-card ${pillar.wide ? 'why-card--wide' : ''} ${directionClass} ${delayClass} ${isVisible ? 'is-visible' : ''}`}
              >
                <div className="why-card__icon">
                  <Icon size={20} />
                </div>
                <h3 className="why-card__title">{pillar.title}</h3>
                <p className="why-card__desc">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
