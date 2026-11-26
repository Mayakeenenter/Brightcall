import React from 'react';
import {
  BRIGHTCALL_VERIFIED_ECOSYSTEM,
  KEEN_SERVICES,
} from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import {
  CodeIcon,
  DatabaseIcon,
  HeadphonesIcon,
  LayersIcon,
  SlidersIcon,
  TargetIcon,
} from './Icons';

const SERVICE_ICONS = {
  'crm-consulting': DatabaseIcon,
  'api-integration': CodeIcon,
  'workflow-automation': LayersIcon,
  'lead-optimization': TargetIcon,
  'calling-config': SlidersIcon,
  'technical-support': HeadphonesIcon,
};

export default function ImplementationSection() {
  const [ref, isVisible] = useReveal();
  const [ecoRef, ecoVisible] = useReveal();

  return (
    <section
      id="implementation"
      ref={ref}
      className="section section--soft"
      aria-labelledby="implementation-heading"
    >
      <div className="container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            KEEN Implementation Services
          </div>
          <h2 id="implementation-heading" className="section-title">
            Integration &amp; Implementation Built Around Your Digital Infrastructure
          </h2>
          <p className="section-subtitle">
            Adopting AI voice automation delivers the greatest operational impact when it
            connects cleanly to your CRM, lead channels, and sales workflows. KEEN
            Enterprises guides the architecture, configuration, and integration from start
            to finish.
          </p>
        </div>

        <div className="services-grid">
          {KEEN_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || DatabaseIcon;
            const directionClass = index < 3 ? 'reveal-left' : 'reveal-right';
            const delayIndex = (index % 3) + 1;
            return (
              <article
                key={service.id}
                className={`service-card ${directionClass} reveal-delay-${delayIndex} ${isVisible ? 'is-visible' : ''}`}
              >
                <div className="service-card__icon">
                  <Icon size={20} />
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>
              </article>
            );
          })}
        </div>

        {/* Bitrix24 & CRM Ecosystem Clarification Panel */}
        <div
          ref={ecoRef}
          className={`ecosystem-panel reveal-left ${ecoVisible ? 'is-visible' : ''}`}
        >
          <div>
            <h3 className="ecosystem-panel__title">
              Bitrix24 Gold Partner &amp; Multi-CRM Integration Expertise
            </h3>
            <p className="ecosystem-panel__desc">
              KEEN Enterprises brings deep experience implementing <strong>Bitrix24</strong>,
              enterprise CRMs, and automated business processes. We help organizations connect
              Brightcall.ai with supported CRM and automation platforms—or architect custom
              API-based integrations tailored to your Bitrix24 pipelines and internal portals.
            </p>
            <p className="ecosystem-panel__note">
              Integration scope is scoped and verified during technical discovery. For systems
              requiring custom triggers or field synchronization, KEEN builds and tests
              API-based and webhook workflows tailored to your environment rather than
              relying on unverified turnkey assumptions.
            </p>
          </div>

          <div className="integration-tags-wrap">
            <div>
              <div className="integration-group__label">
                Brightcall.ai Integration Ecosystem
              </div>
              <div className="integration-pills">
                {BRIGHTCALL_VERIFIED_ECOSYSTEM.crmsAndTools.map((tool) => (
                  <span key={tool} className="integration-pill">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="integration-group__label">
                KEEN Enterprises Implementation Focus
              </div>
              <div className="integration-pills">
                {BRIGHTCALL_VERIFIED_ECOSYSTEM.keenSpecialties.map((item) => (
                  <span
                    key={item}
                    className="integration-pill integration-pill--highlight"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
