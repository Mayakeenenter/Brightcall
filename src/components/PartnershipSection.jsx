import React from 'react';
import { ASSET_PATHS } from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import {
  ArrowDownIcon,
  CheckIcon,
  CpuIcon,
  DatabaseIcon,
  PhoneCallIcon,
} from './Icons';

export default function PartnershipSection() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="partnership"
      ref={ref}
      className="section section--soft"
      aria-labelledby="partnership-heading"
    >
      <div className="container partnership-grid">
        <div className={`partnership-copy reveal-left ${isVisible ? 'is-visible' : ''}`}>
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Strategic Partnership
          </div>
          <h2 id="partnership-heading" className="section-title">
            Bringing Intelligent Communication to Modern Businesses
          </h2>
          <p>
            Modern sales and customer service teams rely on two critical pillars:
            structured customer data inside their CRM and timely, reliable voice
            communication. When those systems operate in silos, inquiries wait too long
            and follow-ups lose context.
          </p>
          <p>
            Through our partnership with <strong>Brightcall.ai</strong>, KEEN Enterprises
            combines its CRM implementation, Bitrix24 expertise, business process
            automation, and custom integration capabilities with Brightcall.ai’s
            AI-powered voice communication platform.
          </p>

          <ul className="partnership-highlights">
            <li>
              <span className="check-badge">
                <CheckIcon size={12} />
              </span>
              <span>
                Connect customer inquiries directly to automated calling workflows without
                manual dialing bottlenecks.
              </span>
            </li>
            <li>
              <span className="check-badge">
                <CheckIcon size={12} />
              </span>
              <span>
                Align sales teams, CRM pipelines, and AI voice interactions inside one
                coherent business process.
              </span>
            </li>
            <li>
              <span className="check-badge">
                <CheckIcon size={12} />
              </span>
              <span>
                Deploy with local implementation guidance, technical architecture support,
                and ongoing consultation from KEEN Enterprises.
              </span>
            </li>
          </ul>
        </div>

        <div
          className={`architecture-card reveal-right reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}
          aria-label="KEEN Enterprises and Brightcall.ai Combined Architecture"
        >
          <div className="architecture-card__brandbar">
            <img
              src={ASSET_PATHS.keenLogo}
              alt="KEEN Enterprises"
              height="26"
              style={{ height: '26px', width: 'auto', borderRadius: '4px' }}
            />
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#5b6b82',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Connected Stack
            </span>
            <img
              src={ASSET_PATHS.brightcallBlueSvg}
              alt="Brightcall.ai"
              height="24"
              style={{ height: '24px', width: 'auto' }}
            />
          </div>

          <div className="architecture-layer">
            <div className="architecture-layer__icon">
              <DatabaseIcon size={18} />
            </div>
            <div>
              <h3 className="architecture-layer__title">Customer Data &amp; CRM Pipelines</h3>
              <p className="architecture-layer__desc">
                Lead capture forms, Bitrix24 and enterprise CRM records, sales stages, and
                team ownership designed by KEEN Enterprises.
              </p>
            </div>
          </div>

          <div className="architecture-connector" aria-hidden="true">
            <ArrowDownIcon size={15} />
          </div>

          <div className="architecture-layer">
            <div className="architecture-layer__icon">
              <CpuIcon size={18} />
            </div>
            <div>
              <h3 className="architecture-layer__title">Integration &amp; Automation Layer</h3>
              <p className="architecture-layer__desc">
                Configured platform connectors, webhooks, and REST API triggers passing
                lead context securely between systems.
              </p>
            </div>
          </div>

          <div className="architecture-connector" aria-hidden="true">
            <ArrowDownIcon size={15} />
          </div>

          <div className="architecture-layer architecture-layer--accent">
            <div className="architecture-layer__icon">
              <PhoneCallIcon size={18} />
            </div>
            <div>
              <h3 className="architecture-layer__title">Brightcall.ai Voice Communication</h3>
              <p className="architecture-layer__desc">
                AI Voice Agents, Speed To Lead triggers, and Smart Dialer workflows
                engaging customers and feeding outcomes back into operations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
