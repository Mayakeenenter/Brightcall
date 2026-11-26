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
            KEEN implementation services
          </div>
          <h2 id="implementation-heading" className="section-title">
            Integration &amp; implementation{' '}
            <span className="section-title-accent">built around your CRM.</span>
          </h2>
          <p className="section-subtitle">
            Voice automation delivers its strongest results when connected cleanly to your
            CRM, lead channels, and daily team workflows. KEEN Enterprises handles the
            architecture, configuration, and verification end to end.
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
              Bitrix24 Gold Partner &amp; multi-CRM integration expertise
            </h3>
            <p className="ecosystem-panel__desc">
              KEEN Enterprises specializes in <strong>Bitrix24</strong>, enterprise CRMs,
              and business workflow automation. We connect Brightcall with supported CRM
              and automation platforms—or build tailored REST API and webhook integrations
              matched to your pipelines and portals.
            </p>
            <p className="ecosystem-panel__note">
              Every integration is scoped and verified against your specific CRM plan and
              portal setup during technical discovery before go-live.
            </p>
          </div>

          <div className="integration-tags-wrap">
            <div>
              <div className="integration-group__label">
                Brightcall integration ecosystem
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
                KEEN Enterprises implementation focus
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
